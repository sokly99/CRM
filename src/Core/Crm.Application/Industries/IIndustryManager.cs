using Crm.Application.Common.Dtos;
using Crm.Application.Industries.Dtos;
using Crm.Domain.Entities;

namespace Crm.Application.Industries;

public interface IIndustryManager
{
    Task<PagedResultDto<Industry>> ListIndustry(GetIndustryListInput input);
    Task<Industry?> GetById(int id);
    Task<Industry?> Create(CreateIndustryDto input);

    Task<Industry?> Update(int id, UpdateIndustryDto input);
    Task<Industry?> Enable(int id);
    Task<Industry?> Disable(int id);
    Task<bool> Delete(int id);
}