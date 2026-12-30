using Crm.Application.Common.Dtos;
using Crm.Application.DTOs.lead;
using Crm.Application.Leads.Dtos;
using Crm.Application.Users;
using Crm.Domain.Entities;

namespace Crm.Application.Leads;

public class LeadManager : ILeadManager
{
    private readonly ILeadRepository _leadRepository;
    private readonly ICurrentUser _currentUser;
    private readonly IUserRepository _userRepository;

    // Temporary test values. Get these from login later.
    // private int tenantId = 1;
    // private long userId = 1;
    // private string userName = "Test User";

    public LeadManager(
        ILeadRepository leadRepository, 
        ICurrentUser currentUser, 
        IUserRepository userRepository)
    {
        _leadRepository = leadRepository;
        _currentUser = currentUser;
        _userRepository = userRepository;
    }

    public async Task<Lead> Create(CreateLeadDto input)
    {
        var assigneeId = await ResolveAssignee(input.AssigneeId);
        
        if (!input.AllowDuplicate)
        {
            var duplicates = await _leadRepository.FindDuplicateIds(input.Phone, input.Email);
            if (duplicates.Count > 0)
                throw new DuplicateLeadException(duplicates);
        }

        var lead = Lead.Create(
            _currentUser.TenantId, _currentUser.UserId, _currentUser.FullName,
            input.Name, input.IndustryId, input.LeadSourceId,
            input.Phone, input.Email, input.Address,
            input.Note, assigneeId);

        return await _leadRepository.Create(lead);
    }

    public async Task<Lead?> GetById(int id)
    {
        return await _leadRepository.GetById(id);
    }

    public async Task<PagedResultDto<Lead>> GetList(GetLeadListInput input)
    {
        var result = await _leadRepository.GetList(input);

        var ids = result.Items
            .Where(l => l.AssigneeId != null)
            .Select(l => l.AssigneeId!.Value)
            .Distinct()
            .ToList();

        var names = await _userRepository.GetNames(ids);
        Console.WriteLine($"ids: {string.Join(",", ids)} | names: {string.Join(",", names.Values)}");

        foreach (var lead in result.Items)
        {
            if (lead.AssigneeId is long id)
                lead.SetAssigneeName(names.GetValueOrDefault(id));
        }

        return result;
        // return await _leadRepository.GetList(input);
    }

    public async Task<Lead?> Update(int id, UpdateLeadDto input)
    {
        var lead = await _leadRepository.GetById(id);
        if (lead == null) return null;

        lead.Update(
            _currentUser.UserId, input.Name, input.IndustryId, input.LeadSourceId,
            input.Phone, input.Email, input.Address,
            input.Status, input.Note, input.AssigneeId);

        return await _leadRepository.Update(lead);
    }

    public async Task<bool> Delete(int id)
    {
        return await _leadRepository.Delete(id, _currentUser.UserId);
    }

    



    // Assign ==========================
    public async Task<List<SalesStaffDto>> GetAssignableStaff()
    {
        // Only staff from the logged-in user's company
        var staff = await _userRepository.GetActiveSalesStaff(_currentUser.TenantId);

        // Convert each User to the smaller DTO
        return staff.Select(u => new SalesStaffDto(u.Id, u.FullName, u.Email)).ToList();
    }

    private async Task<long?> ResolveAssignee(long? requestedId)
    {
            // Sales Staff: always themselves
        if (_currentUser.Role == UserRole.SalesStaff)
        {
            if (requestedId.HasValue && requestedId != _currentUser.UserId)
                throw new UnauthorizedAccessException("You can only assign leads to yourself.");

            return _currentUser.UserId;
        }

        // Manager or Admin: must choose someone
        if (!requestedId.HasValue)
            return null;

        // The tenant filter hides users from other companies
        var staff = await _userRepository.GetById(requestedId.Value, _currentUser.TenantId);

        if (staff == null || !staff.CanBeAssignedLeads())
            throw new ArgumentException("The selected user cannot be assigned leads.");


        return staff.Id;
    }

    public async Task<Lead?> Assign(int id, AssignLeadDto input)
    {
        var lead = await _leadRepository.GetById(id); // own company only
        if (lead == null) return null;

        var newAssigneeId = await ResolveAssignee(input.AssigneeId)
                ?? throw new ArgumentException("Please select a sales staff member."); // same checks as create

        var previousId = lead.AssigneeId;
        if (previousId == newAssigneeId)
            throw new ArgumentException("This lead is already assigned to this user.");
            lead.AssignTo(newAssigneeId, _currentUser.UserId);

            await _leadRepository.SaveAssignment(LeadAssignmentHistory.Create(
                lead.Id, previousId, newAssigneeId, _currentUser.UserId
            ));
        await FillAssigneeNames(new[] { lead });
        
        return lead;
    }

    private async Task FillAssigneeNames(IEnumerable<Lead> leads)
    {
        var ids = leads
            .Where(l => l.AssigneeId != null)
            .Select(l => l.AssigneeId!.Value)
            .Distinct()
            .ToList();

        var names = await _userRepository.GetNames(ids);

        foreach (var lead in leads)
        {
            if (lead.AssigneeId is long id)
                lead.SetAssigneeName(names.GetValueOrDefault(id));
        }
    }
}