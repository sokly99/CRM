using Crm.Application.Common.Dtos;
using Crm.Application.Common.Extensions;
using Crm.Application.Leads;
using Crm.Application.Leads.Dtos;
using Crm.Application.Users;
using Crm.Domain.Entities;
using Crm.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Crm.Infrastructure.Repository;

public class LeadRepository : ILeadRepository
{
    private readonly AppDbContext _dbContext;
    private readonly ICurrentUser _currentUser;

    private int TenantId => _currentUser.TenantId; 
    // Temporary test company. Get this from login later.
    // private const int TenantId = 1;

    public LeadRepository(AppDbContext dbContext,ICurrentUser currentUser )
    {
        _dbContext = dbContext;
        _currentUser = currentUser;
    }

    // The only leads the current user is allowed to touch
    private IQueryable<Lead> AccessibleLeads()
    {
        var query = _dbContext.Lead.Where(x => x.IdFromTenant == TenantId);

        if (_currentUser.Role == UserRole.SalesStaff)
        query = query.Where(x => x.AssigneeId == _currentUser.UserId);

        return query;
    }
    public async Task<List<int>> FindDuplicateIds(string? phone, string? email)
    {
        phone = phone?.Trim();
        email = email?.Trim().ToLower();

        if (string.IsNullOrEmpty(phone) && string.IsNullOrEmpty(email))
            return new List<int>();

        // Checks the whole company, not only the user's own leads
        return await _dbContext.Lead
            .Where(x => x.IdFromTenant == TenantId &&
                ((!string.IsNullOrEmpty(phone) && x.Phone == phone) ||
                (!string.IsNullOrEmpty(email) && x.Email != null && x.Email.ToLower() == email)))
            .Select(x => x.Id)   // only IDs, no private details
            .Take(5)
            .ToListAsync();
    }

    public async Task<Lead> Create(Lead entity)
    {
        // Both saves succeed, or neither does
        await using var transaction = await _dbContext.Database.BeginTransactionAsync();

        _dbContext.Lead.Add(entity);
        await _dbContext.SaveChangesAsync(); // the lead gets its Id here

        if (entity.AssigneeId.HasValue)
        {
            _dbContext.LeadAssignmentHistory.Add(LeadAssignmentHistory.Create(
                entity.Id, null, entity.AssigneeId.Value, _currentUser.UserId
            ));
            await _dbContext.SaveChangesAsync();
        }

        await transaction.CommitAsync();

        return entity;
    }

    public async Task<Lead?> GetById(int id)
    {
        // return await _dbContext.Lead
        return await AccessibleLeads()
            .Include(x => x.Industry)
            .Include(x => x.LeadSource)
            .FirstOrDefaultAsync(x => x.Id == id && x.IdFromTenant == _currentUser.TenantId);
    }

    public async Task<PagedResultDto<Lead>> GetList(GetLeadListInput input)
    {
        // var query = _dbContext.Lead.AsNoTracking()
        //     .Where(x => x.IdFromTenant == _currentUser.TenantId);
        var query = AccessibleLeads().AsNoTracking();

        if (!string.IsNullOrWhiteSpace(input.Keyword))
        {
            var pattern = $"%{input.Keyword.Trim()}%";
            query = query.Where(x =>
                EF.Functions.ILike(x.Name, pattern) ||
                (x.Email != null && EF.Functions.ILike(x.Email, pattern)) ||
                (x.Phone != null && EF.Functions.ILike(x.Phone, pattern)));
        }

        if (input.IndustryId.HasValue)
            query = query.Where(x => x.IndustryId == input.IndustryId);

        if (input.LeadSourceId.HasValue)
            query = query.Where(x => x.LeadSourceId == input.LeadSourceId);

        if (input.AssigneeId.HasValue)
            query = query.Where(x => x.AssigneeId == input.AssigneeId);
        
        if (input.Unassigned == true)
            query = query.Where(l => l.AssigneeId == null);

        if (input.Status.HasValue)
            query = query.Where(x => x.Status == input.Status);

        if (input.Type.HasValue)
            query = query.Where(x => x.Type == input.Type);

        var total = await query.CountAsync();

        var items = await query
            .Include(x => x.Industry)
            .Include(x => x.LeadSource)
            .OrderByDescending(x => x.Id)
            .ApplyPaging(input.SkipCount, input.MaxResultCount)
            .ToListAsync();

        return new PagedResultDto<Lead>
        {
            Items = items,
            TotalCount = total,
            Page = input.SkipCount,
            PageSize = input.MaxResultCount
        };
    }

    public async Task<Lead> Update(Lead entity)
    {
        await _dbContext.SaveChangesAsync();
        return entity;
    }

    public async Task<bool> Delete(int id, long? userId)
    {
        var lead = await GetById(id);
        if (lead == null) return false;

        lead.Delete(userId);
        await _dbContext.SaveChangesAsync();
        return true;
    }

    public async Task SaveAssignment(LeadAssignmentHistory history)
    {
        _dbContext.LeadAssignmentHistory.Add(history);
        await _dbContext.SaveChangesAsync(); // saves the lead change and history together
    }
}