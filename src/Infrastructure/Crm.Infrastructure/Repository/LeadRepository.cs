using Crm.Application.Common.Dtos;
using Crm.Application.Common.Extensions;
using Crm.Application.DTOs.lead;
using Crm.Application.Leads;
using Crm.Application.Leads.Dtos;
using Crm.Domain.Entities;
using Crm.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Crm.Infrastructure.Repositories;

public class LeadRepository : ILeadRepository
{
    private readonly AppDbContext _dbContext;

    // Temporary test company. Get this from login later.
    private const int TenantId = 1;

    public LeadRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<Lead> Create(Lead entity)
    {
        _dbContext.Lead.Add(entity);
        await _dbContext.SaveChangesAsync();
        return entity;
    }

    public async Task<Lead?> GetById(int id)
    {
        return await _dbContext.Lead
            .Include(x => x.Industry)
            .Include(x => x.LeadSource)
            .FirstOrDefaultAsync(x => x.Id == id && x.IdFromTenant == TenantId);
    }

    public async Task<PagedResultDto<Lead>> GetList(GetLeadListInput input)
    {
        var query = _dbContext.Lead.AsNoTracking()
            .Where(x => x.IdFromTenant == TenantId);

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
}