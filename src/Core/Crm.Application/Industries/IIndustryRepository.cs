using Crm.Application.Industries.Dtos;
using Crm.Domain.Entities;

namespace Crm.Application.Industries;

public interface IIndustryRepository
{
    Task<List<Industry>> GetAll();
    Task<Industry?> GetById(int id, int tenantId);
    Task Add(Industry industry);

    Task SaveChange();
    Task<bool> Enable(int id, int tenantId, long? userId);
    Task<bool> Disable(int id, int tenantId, long? userId);

    Task<bool> Delete(int id, long? userId);

}
