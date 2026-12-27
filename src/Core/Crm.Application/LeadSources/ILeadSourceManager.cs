// ILeadSourceManager.cs
using Crm.Application.Common.Dtos;
using Crm.Application.LeadSources.Dtos;
using Crm.Domain.Entities;

namespace Crm.Application.LeadSources;

public interface ILeadSourceManager
{
    Task<PagedResultDto<LeadSource>> GetList(GetLeadSourceInput input);
    Task<LeadSource?> GetById(int id);
    Task<LeadSource> Create(CreateLeadSource input);
    Task<LeadSource?> Update(int id, UpdateLeadSource input);
    Task<bool> Delete(int id);
}