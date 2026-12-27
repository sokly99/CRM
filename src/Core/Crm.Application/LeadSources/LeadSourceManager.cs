// LeadSourceManager.cs
using Crm.Application.Common.Dtos;
using Crm.Application.Leads;
using Crm.Application.Leads.Dtos;
using Crm.Application.LeadSources.Dtos;
using Crm.Domain.Entities;

namespace Crm.Application.LeadSources;

public class DuplicateLeadSourceException(string name)
    : Exception($"Lead source '{name}' already exists.");

public class LeadSourceManager : ILeadSourceManager
{
    private readonly ILeadSourceRepository _leadSourceRepository;
        // Temporary test values. Get these from login later.
    private int tenantId = 1;
    private long userId = 1;
    public LeadSourceManager(ILeadSourceRepository leadSourceRepository)
    {
        _leadSourceRepository = leadSourceRepository;
    }
    public async Task<PagedResultDto<LeadSource>> GetList(GetLeadSourceInput input)
    {
        return await _leadSourceRepository.GetList(input);
    }
    public async Task<LeadSource?> GetById(int id)
    {
        return await _leadSourceRepository.GetById(id);
    }

    public async Task<LeadSource> Create(CreateLeadSource input)
    {
        var leadSource = LeadSource.Create(
            tenantId, userId,
            input.Name
        );
        return await _leadSourceRepository.Create(leadSource);
    }
    public async Task<LeadSource?> Update(int id, UpdateLeadSource input)
    {
        var leadSource = await _leadSourceRepository.GetById(id);
        if (leadSource == null) return null;

        leadSource.Update(userId, input.Name);
        return await _leadSourceRepository.Update(leadSource);
    }

    public async Task<bool> Delete(int id)
    {
        return await _leadSourceRepository.Delete(id, userId);
    }
}