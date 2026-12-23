using Crm.Application.LeadSources;
using Crm.Domain.Entities;
using Crm.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Crm.Infrastructure.Repository;

public class LeadSourceRepository(AppDbContext db) : ILeadSourceRepository
{
    public Task<List<LeadSource>> GetAll(int tenantId) => 
        db.LeadSource
        .AsNoTracking()
        .Where(x => x.IdFromTenant == tenantId || x.IdFromTenant == 0)
        .OrderBy(x => x.Name)
        .ToListAsync();

    public Task<LeadSource?> GetById(int id, int tenantId) =>
        db.LeadSource.FirstOrDefaultAsync(x => x.Id == id && x.IdFromTenant == tenantId);
    public Task<bool> ExistsByName(int tenantId, string name, int? excludeId = null) =>
        db.LeadSource.AnyAsync(x =>
            (x.IdFromTenant == tenantId || x.IdFromTenant == 0) &&
            x.Id != (excludeId ?? 0) &&
            x.Name.ToLower() == name.ToLower());

    public async Task Add(LeadSource leadSource, CancellationToken ct = default)
    {
        db.LeadSource.Add(leadSource);
        await db.SaveChangesAsync(ct);
    }
    public Task SaveChanges() => db.SaveChangesAsync();
}