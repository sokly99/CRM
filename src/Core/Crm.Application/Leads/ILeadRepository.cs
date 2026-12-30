using Crm.Application.Common.Dtos;
using Crm.Application.Leads.Dtos;
using Crm.Domain.Entities;

namespace Crm.Application.Leads
{
    public interface ILeadRepository
    {
        Task<List<int>> FindDuplicateIds(string? phone, string? email);
        
        Task<Lead> Create(Lead entity);
        Task<Lead?> GetById(int id);
        Task<PagedResultDto<Lead>> GetList(GetLeadListInput input);
        Task<Lead> Update(Lead entity);
        Task<bool> Delete(int id, long? userId);
        Task SaveAssignment(LeadAssignmentHistory history);

    }
}
