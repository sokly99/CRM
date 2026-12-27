using Crm.Application.Common.Dtos;
using Crm.Application.Industries;
using Crm.Application.Industries.Dtos;
using Crm.Domain.Entities;
using Crm.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Crm.Infrastructure.Repository;

public class IndustryRepository : IIndustryRepository
{
    private readonly AppDbContext _dbContext;
    private const int TenantId = 1;

    public IndustryRepository(AppDbContext context)
    {
        _dbContext = context;
    }
    public async Task<PagedResultDto<Industry>> ListIndustry(GetIndustryListInput input)
    {
        var query = _dbContext.Set<Industry>()
            .AsNoTracking()
            .Where(x => x.IdFromTenant == TenantId);

        if (!string.IsNullOrWhiteSpace(input.Keyword))
        {
            var pattern = $"%{input.Keyword.Trim()}%";
            query = query.Where(x => EF.Functions.ILike(x.Name, pattern));
        }

        if (input.Status.HasValue)
            query = query.Where(x => x.Status == input.Status.Value);

        var total = await query.CountAsync();

        var page = Math.Max(input.Page, 1);
        var pageSize = Math.Clamp(input.PageSize, 1, 100);

        var items = await query
            .OrderBy(x => x.Name)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return new PagedResultDto<Industry>
        {
            Items = items,
            TotalCount = total,
            Page = page,
            PageSize = pageSize
        };
    }
    public async Task<Industry> Create(Industry entity)
    {
        _dbContext.Industry.Add(entity);
        await _dbContext.SaveChangesAsync();
        return entity;
    }
    public async Task<Industry> Update(Industry entity)
    {
        await _dbContext.SaveChangesAsync();
        return entity;
    }
    public async Task<Industry?> GetById(int id)
    {
        return await _dbContext.Industry
        .FirstOrDefaultAsync(x => x.Id == id && x.IdFromTenant == TenantId);
    }
    public async Task<bool> Enable(int id, int tenantId, long? userId)
    {
        var industry = await _dbContext.Industry
            .FirstOrDefaultAsync(x =>
                x.Id == id &&
                x.IdFromTenant == tenantId &&
                !x.IsDeleted);

        if (industry == null)
            return false;

        industry.Enable(userId);

        await _dbContext.SaveChangesAsync();

        return true;
    }
    public async Task<bool> Disable(int id, int tenantId, long? userId)
    {
        var industry = await _dbContext.Industry
            .FirstOrDefaultAsync(x =>
                x.Id == id &&
                x.IdFromTenant == tenantId &&
                !x.IsDeleted);

        if (industry == null)
            return false;

        industry.Disable(userId);

        await _dbContext.SaveChangesAsync();

        return true;
    }
    public async Task<bool> Delete(int id, long? userId)
    {
        var industry = await GetById(id);
        if (industry == null) return false;
        
        industry.Delete(userId);
        await _dbContext.SaveChangesAsync();
        return true;
    }  
}