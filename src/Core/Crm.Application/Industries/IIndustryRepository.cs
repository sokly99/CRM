using Crm.Application.Common.Dtos;
using Crm.Application.Industries.Dtos;
using Crm.Domain.Entities;

namespace Crm.Application.Industries;

public interface IIndustryRepository
{
    Task<PagedResultDto<Industry>> ListIndustry(GetIndustryListInput input);
    Task<Industry?> GetById(int id);
    Task<Industry> Create(Industry entity);
    Task<Industry> Update(Industry entity);

    // Task SaveChange();
    Task<bool> Enable(int id, int tenantId, long? userId);
    Task<bool> Disable(int id, int tenantId, long? userId);

    Task<bool> Delete(int id, long? userId);

}
