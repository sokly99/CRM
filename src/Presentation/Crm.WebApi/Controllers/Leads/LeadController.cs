
using Crm.Application.DTOs.lead;

using Crm.Application.Leads;
using Crm.Application.Leads.Dtos;

using Crm.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace Crm.WebApi.Controllers.Leads
{
    [ApiController]
    [Route("api/[controller]")]
    public class LeadController : ControllerBase
    {
        private readonly ILeadManager _leadManager;

        public LeadController(ILeadManager leadManager)
        {
            _leadManager = leadManager;
        }

        [HttpPost("create")]
        public async Task<IActionResult> Create(CreateLeadDto input)
        {
            var lead = await _leadManager.Create(input);
            return Ok(lead);
        }


        [HttpPost("get/{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var lead = await _leadManager.GetById(id);

            if (lead == null)
            {
                return NotFound();
            }

            return Ok(lead);
        }



        [HttpPost("list")]
        public async Task<IActionResult> GetList([FromQuery] GetLeadListInput input)
        {
            var result = await _leadManager.GetList(input);
            return Ok(result);
        }


        [HttpPost("update/{id}")]
        public async Task<IActionResult> Update(int id, UpdateLeadDto input)
        {
            var lead = await _leadManager.Update(id, input);

            if (lead == null)
            {
                return NotFound();
            }

            return Ok(lead);
        }


        [HttpPost("delete/{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _leadManager.Delete(id);

            if (!deleted)
            {
                return NotFound();
            }

            return NoContent();
        }
    }
}
