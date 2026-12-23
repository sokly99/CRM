// LeadSourceManager.cs
using Crm.Application.LeadSources.Dtos;
using Crm.Domain.Entities;

namespace Crm.Application.LeadSources;

public class DuplicateLeadSourceException(string name)
    : Exception($"Lead source '{name}' already exists.");

public class LeadSourceManager(ILeadSourceRepository repository) : ILeadSourceManager
{
    public async Task<List<LeadSourceDto>> GetAll(int tenantId)
    {
        var items = await repository.GetAll(tenantId);
        return items.Select(ToDto).ToList();
    }
    public async Task<LeadSourceDto?> GetById(int id, int tenantId)
    {
        var item = await repository.GetById(id, tenantId);
        return item == null ? null : ToDto(item);
    }

    public async Task<LeadSourceDto> Create(int tenantId, long? userId, CreateLeadSource input)
    {
        var item = LeadSource.Create(tenantId, userId, input.Name);

        if (await repository.ExistsByName(tenantId, item.Name))
            throw new DuplicateLeadSourceException(item.Name);

        await repository.Add(item);
        return ToDto(item);
    }
    public async Task<LeadSourceDto?> Update(int id, int tenantId, long? userId, UpdateLeadSource input)
    {
        var item = await repository.GetById(id, tenantId);
        if (item == null) return null;

        item.Update(userId, input.Name);

        if (await repository.ExistsByName(tenantId, item.Name, id))
            throw new DuplicateLeadSourceException(item.Name);

        await repository.SaveChanges();
        return ToDto(item);
    }

    public async Task<bool> Delete(int id, int tenantId, long? userId)
    {
        var item = await repository.GetById(id, tenantId);
        if (item == null) return false;

        item.Delete(userId); // soft delete
        await repository.SaveChanges();
        return true;
    }
     public async Task<bool> SetStatus(int id, int tenantId, long? userId, bool active)
    {
        var item = await repository.GetById(id, tenantId);
        if (item == null) return false;

        if (active) item.Enable(userId);
        else item.Disable(userId);

        await repository.SaveChanges();
        return true;
    }
    
    private static LeadSourceDto ToDto(LeadSource x) => new()
    {
        Id = x.Id,
        Name = x.Name,
        Status = x.Status.ToString(),
        CreatedAt = x.CreatedAt
    };
}