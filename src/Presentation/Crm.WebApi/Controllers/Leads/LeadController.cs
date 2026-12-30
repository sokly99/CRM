
using Crm.Application.DTOs.lead;

using Crm.Application.Leads;
using Crm.Application.Leads.Dtos;
using Crm.Domain.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Crm.WebApi.Controllers.Leads
{
    [Authorize]   // every endpoint below now requires a valid token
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
            try
            {
                return Ok(await _leadManager.Create(input));
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (UnauthorizedAccessException ex)
            {
                return StatusCode(403, new { message = ex.Message });
            }
            catch (DuplicateLeadException ex)
            {
                return Conflict(new { message = ex.Message, leadIds = ex.LeadIds });
            }
            // var lead = await _leadManager.Create(input);
            // return Ok(lead);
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

// Could be admin and manager can delete lead
// [Authorize(Roles = Roles.Admin + "," + Roles.SalesManager)]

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



        [Authorize(Roles = Roles.Admin + "," + Roles.SalesManager)]
        [HttpGet("AssignableStaff")]
        public async Task<IActionResult> GetAssignableStaff()
        {
            return Ok(await _leadManager.GetAssignableStaff());
        }



        [Authorize(Roles = Roles.Admin + "," + Roles.SalesManager)]
        [HttpPut("{id}/Assign")]
        public async Task<IActionResult> Assign(int id, AssignLeadDto input)
        {
            try
            {
                var lead = await _leadManager.Assign(id, input);
                return lead == null ? NotFound() : Ok(lead);
            } catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message});
            }
        }
    }
}
