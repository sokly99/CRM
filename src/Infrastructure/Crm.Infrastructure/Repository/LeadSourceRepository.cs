using Crm.Application.Common.Dtos;
using Crm.Application.LeadSources;
using Crm.Application.LeadSources.Dtos;
using Crm.Domain.Entities;
using Crm.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Crm.Infrastructure.Repository;

public class LeadSourceRepository : ILeadSourceRepository
{
    private readonly AppDbContext _dbContext;
    // Temporary test company. Get this from login later.
    private const int TenantId = 1;
    public LeadSourceRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    } 
    public async Task<PagedResultDto<LeadSource>> GetList(GetLeadSourceInput input) {
        var query = _dbContext.Set<LeadSource>()
            .AsNoTracking()
            .Where(x => x.IdFromTenant == TenantId);

        // Search by name
        if (!string.IsNullOrWhiteSpace(input.Keyword))
        {
            var keyword = $"%{input.Keyword.Trim()}%";

            query = query.Where(x =>
                EF.Functions.ILike(x.Name, keyword));
        }
        // Filter by status
        if (input.Status.HasValue)
        {
            query = query.Where(x => x.Status == input.Status.Value);
        }

        // Get total count before pagination
        var totalCount = await query.CountAsync();

        // Pagination
        var items = await query
            .OrderBy(x => x.Name)
            .Skip(input.SkipCount)
            .Take(input.MaxResultCount)
            .ToListAsync();

        return new PagedResultDto<LeadSource>
        {
            Items = items,
            TotalCount = totalCount
        };
    }

    public async Task<LeadSource?> GetById(int id) 
    {
        return await _dbContext.LeadSource
        .FirstOrDefaultAsync(x => x.Id == id);
    }

    public async Task<LeadSource> Create(LeadSource entity)
    {
        _dbContext.LeadSource.Add(entity);
        await _dbContext.SaveChangesAsync();
        return entity;
    }
    public async Task<LeadSource> Update(LeadSource entity)
    {
        await _dbContext.SaveChangesAsync();
        return entity;
    } 
    public async Task<bool> Delete(int id, long? userId)
    {
        var leadSource = await GetById(id);
        if (leadSource == null) return false;
        leadSource.Delete(userId);
        await _dbContext.SaveChangesAsync();
        return true;
    }
}