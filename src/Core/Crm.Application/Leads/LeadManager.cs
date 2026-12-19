using Crm.Application.Common.Dtos;
using Crm.Application.DTOs.lead;
using Crm.Application.Leads.Dtos;
using Crm.Domain.Entities;

namespace Crm.Application.Leads;

public class LeadManager : ILeadManager
{
    private readonly ILeadRepository _leadRepository;

    // Temporary test values. Get these from login later.
    private int tenantId = 1;
    private long userId = 1;
    private string userName = "Test User";

    public LeadManager(ILeadRepository leadRepository)
    {
        _leadRepository = leadRepository;
    }

    public async Task<Lead> Create(CreateLeadDto input)
    {
        var lead = Lead.Create(
            tenantId, userId, userName,
            input.Name, input.IndustryId, input.LeadSourceId,
            input.Phone, input.Email, input.Address,
            input.Note, input.AssigneeId);

        return await _leadRepository.Create(lead);
    }

    public async Task<Lead?> GetById(int id)
    {
        return await _leadRepository.GetById(id);
    }

    public async Task<PagedResultDto<Lead>> GetList(GetLeadListInput input)
    {
        return await _leadRepository.GetList(input);
    }

    public async Task<Lead?> Update(int id, UpdateLeadDto input)
    {
        var lead = await _leadRepository.GetById(id);
        if (lead == null) return null;

        lead.Update(
            userId, input.Name, input.IndustryId, input.LeadSourceId,
            input.Phone, input.Email, input.Address,
            input.Status, input.Note, input.AssigneeId);

        return await _leadRepository.Update(lead);
    }

    public async Task<bool> Delete(int id)
    {
        return await _leadRepository.Delete(id, userId);
    }
}