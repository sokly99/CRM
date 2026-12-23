// ILeadSourceRepository.cs
using Crm.Domain.Entities;

namespace Crm.Application.LeadSources;

public interface ILeadSourceRepository
{
    Task<List<LeadSource>> GetAll(int tenantId);
    Task<LeadSource?> GetById(int id, int tenantId);
    // Task<bool> ExistsByNameAsync(int tenantId, string name, CancellationToken ct = default);
    Task<bool> ExistsByName(int tenantId, string name, int? excludeId = null);
    Task Add(LeadSource leadSource, CancellationToken ct = default);
    Task SaveChanges();
}