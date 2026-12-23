
using Crm.Application.LeadSources;
using Crm.Application.LeadSources.Dtos;

using Microsoft.AspNetCore.Mvc;

namespace Crm.WebApi.Controllers.LeadSources;

[ApiController]
[Route("api/lead-sources")]
public class LeadSourceController : ControllerBase
{
    // Temporary for local testing
    private const int TenantId = 1;
    private static readonly long? UserId = null;
    private readonly ILeadSourceManager _leadSourceManager;
    public LeadSourceController(ILeadSourceManager manager)
    {
        _leadSourceManager = manager;
    }
    [HttpGet]
    public async Task<IActionResult> List() =>
        Ok(await _leadSourceManager.GetAll(TenantId));

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var item = await _leadSourceManager.GetById(id, TenantId);
        return item == null ? NotFound() : Ok(item);
    }


    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateLeadSource dto)
    {
        // Temporary tenant and user for local testing
        int tenantId = 1;
        long? userId = null;

        try
        {
            var leadSource = await _leadSourceManager.Create(tenantId, userId, dto);
            return Ok(leadSource);
        }
        catch (DuplicateLeadSourceException ex)
        {
            return Conflict(new { message = ex.Message });
        }
    }
     [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateLeadSource dto)
    {
        try
        {
            var item = await _leadSourceManager.Update(id, TenantId, UserId, dto);
            return item == null ? NotFound() : Ok(item);
        }
        catch (DuplicateLeadSourceException ex)
        {
            return Conflict(new { message = ex.Message });
        }
    }
        [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id) =>
        await _leadSourceManager.Delete(id, TenantId, UserId) ? NoContent() : NotFound();

    [HttpPatch("{id:int}/enable")]
    public async Task<IActionResult> Enable(int id) =>
        await _leadSourceManager.SetStatus(id, TenantId, UserId, true) ? NoContent() : NotFound();

    [HttpPatch("{id:int}/disable")]
    public async Task<IActionResult> Disable(int id) =>
        await _leadSourceManager.SetStatus(id, TenantId, UserId, false) ? NoContent() : NotFound();
}