// ILeadSourceRepository.cs
using Crm.Application.Common.Dtos;
using Crm.Application.LeadSources.Dtos;
using Crm.Domain.Entities;

namespace Crm.Application.LeadSources;

public interface ILeadSourceRepository
{
    Task<PagedResultDto<LeadSource>> GetList(GetLeadSourceInput input);
    Task<LeadSource?> GetById(int id);
    Task<LeadSource> Create(LeadSource entity);
    Task<LeadSource> Update(LeadSource entity);
    Task<bool> Delete(int id, long? userId);
}