
using Crm.Application.LeadSources;
using Crm.Application.LeadSources.Dtos;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Crm.WebApi.Controllers.LeadSources;

[Authorize]
[ApiController]
[Route("api/lead-sources")]
public class LeadSourceController : ControllerBase
{
    // Temporary for local testing
    // private const int TenantId = 1;
    // private static readonly long? UserId = null;
    private readonly ILeadSourceManager _leadSourceManager;
    public LeadSourceController(ILeadSourceManager manager)
    {
        _leadSourceManager = manager;
    }
    [HttpGet]
    public async Task<IActionResult> GetList([FromQuery] GetLeadSourceInput input) 
    {
        var result = await _leadSourceManager.GetList(input);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var leadSource = await _leadSourceManager.GetById(id);
        if (leadSource == null) return NotFound();

        return Ok(leadSource);
    }


    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateLeadSource input)
    {
        var leadSource = await _leadSourceManager.Create(input);
        return Ok(leadSource);
    }
     [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, UpdateLeadSource input)
    {
        var leadSource = await _leadSourceManager.Update(id, input);
        if (leadSource == null)
        {
            return NotFound();
        }
        return Ok(leadSource);
    }
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _leadSourceManager.Delete(id);
        if (!deleted)
        {
            return NotFound();
        }
        return NoContent();
    }

    // [HttpPatch("{id:int}/enable")]
    // public async Task<IActionResult> Enable(int id) =>
    //     await _leadSourceManager.SetStatus(id, TenantId, UserId, true) ? NoContent() : NotFound();

    // [HttpPatch("{id:int}/disable")]
    // public async Task<IActionResult> Disable(int id) =>
    //     await _leadSourceManager.SetStatus(id, TenantId, UserId, false) ? NoContent() : NotFound();
}