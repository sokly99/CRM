using Crm.Application.Industries;
using Crm.Application.Industries.Dtos;
using Crm.Domain.Entities;
using Crm.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Crm.Infrastructure.Repository;

public class IndustryRepository : IIndustryRepository
{
    private readonly AppDbContext _context;

    public IndustryRepository(AppDbContext context)
    {
        _context = context;
    }
    public async Task<List<Industry>> GetAll()
    {
        return await _context.Industries
            .ToListAsync();
    }
    public async Task Add(Industry industry)
    {
        await _context.Industries.AddAsync(industry);
    }
    public async Task SaveChange()
    {
        await _context.SaveChangesAsync();
    }
    public async Task<Industry?> GetById(int id, int tenantId)
    {
        return await _context.Industries.FirstOrDefaultAsync(x => 
        x.Id == id && x.IdFromTenant == tenantId);
    }
    public async Task<bool> Enable(int id, int tenantId, long? userId)
    {
        var industry = await _context.Industries
            .FirstOrDefaultAsync(x =>
                x.Id == id &&
                x.IdFromTenant == tenantId &&
                !x.IsDeleted);

        if (industry == null)
            return false;

        industry.Enable(userId);

        await _context.SaveChangesAsync();

        return true;
    }
    public async Task<bool> Disable(int id, int tenantId, long? userId)
    {
        var industry = await _context.Industries
            .FirstOrDefaultAsync(x =>
                x.Id == id &&
                x.IdFromTenant == tenantId &&
                !x.IsDeleted);

        if (industry == null)
            return false;

        industry.Disable(userId);

        await _context.SaveChangesAsync();

        return true;
    }
    public async Task<bool> Delete(int id, long? userId)
    {
        var industry = await _context.Industries
            .FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted);

        if (industry == null)
            return false;

        industry.Delete(userId);

        await _context.SaveChangesAsync();

        return true;
    }  
}