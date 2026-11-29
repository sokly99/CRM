using Crm.Application.DTOs.Companies;
using Crm.Application.DTOs.lead;
using Crm.Application.Interfaces.Manager;
using Crm.Application.Interfaces.Repository;
using Crm.Application.Managers;
using Crm.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace Crm.WebApi.Controllers.Leads
{
    [ApiController]
    [Route("api/[controller]")]
    public class LeadController: ControllerBase
    {
        public readonly ILeadRepository _leadRepository;
        public readonly ILeadManager _leadManager;
        public LeadController(ILeadRepository leadRepository, ILeadManager leadManager)
        {
            _leadRepository = leadRepository;
            _leadManager = leadManager;
        }
        [HttpPost]
        public  async Task<IdentityResult> Create(CreateLeadDto input)
        {
               var lead =Lead.Create(
                input.Name,
                input.IndustryId,
                input.LeadSourceId,
                input.Phone,
                input.Email,
                input.Address,
                input.Note,
                input.AssigneeId);
            await _leadManager.Create(lead);
            return IdentityResult.Success;
        }
    }
}
