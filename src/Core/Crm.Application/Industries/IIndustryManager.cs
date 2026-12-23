using Crm.Application.Industries.Dtos;

namespace Crm.Application.Industries;

public interface IIndustryManager
{
    Task<List<IndustryDto>> GetAll();
    Task<IndustryDto?> GetById(int id, int tenantId);
    Task<IndustryDto> Create(
        int tenantId,
        long? userId,
        CreateIndustryDto dto);

    Task<bool> Update(int id, int tenantId, long? userId, UpdateIndustryDto dto);
    Task<bool> Enable(int id, int tenantId, long? userId);
    Task<bool> Disable(int id, int tenantId, long? userId);
    Task<bool> Delete(int id, long? userId);
}