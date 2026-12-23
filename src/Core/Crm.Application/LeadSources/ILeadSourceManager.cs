// ILeadSourceManager.cs
using Crm.Application.LeadSources.Dtos;

namespace Crm.Application.LeadSources;

public interface ILeadSourceManager
{
    Task<List<LeadSourceDto>> GetAll(int tenantId);
    Task<LeadSourceDto?> GetById(int id, int tenantId);
    Task<LeadSourceDto> Create(int tenantId, long? userId, CreateLeadSource input);
    Task<LeadSourceDto?> Update(int id, int tenantId, long? userId, UpdateLeadSource input);
    Task<bool> Delete(int id, int tenantId, long? userId);
    Task<bool> SetStatus(int id, int tenantId, long? userId, bool active);
}