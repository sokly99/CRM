using Crm.Application.Industries;
using Crm.Application.Industries.Dtos;
using Microsoft.AspNetCore.Mvc;

namespace Crm.WebApi.Controllers.Industries;

[ApiController]
[Route("api/industries")]
public class IndustryController : ControllerBase
{
    private readonly IIndustryManager _industryManager;

    public IndustryController(IIndustryManager manager)
    {
        _industryManager = manager;
    }
    
    [HttpGet]
    public async Task<IActionResult> List()
    {
        var industries = await _industryManager.GetAll();

        return Ok(industries);
    }
    
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        int tenantId = 1; // Temporary for local testing

        var industry = await _industryManager.GetById(id, tenantId);

        if (industry == null)
            return NotFound();

        return Ok(industry);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateIndustryDto dto)
    {
        // Temporary tenant and user for local testing
        int tenantId = 1;
        long? userId = null;

        var industry = await _industryManager.Create(tenantId, userId, dto);
        return Ok(industry);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(
        int id, [FromBody] UpdateIndustryDto dto)
    {
        // Temporary tenant and user for local testing
        int tenantId = 1;
        long? userId = null;

        var updated = await _industryManager.Update(
            id,
            tenantId,
            userId,
            dto
        );

        if (!updated)
            return NotFound();

        return Ok(updated);
    }
    [HttpPut("{id:int}/enable")]
    public async Task<IActionResult> Enable(int id)
    {
        int tenantId = 0;
        long? userId = null;

        var result = await _industryManager.Enable(id, tenantId, userId);

        if (!result)
            return NotFound();

        return NoContent();
    }

    [HttpPut("{id:int}/disable")]
    public async Task<IActionResult> Disable(int id)
    {
        int tenantId = 0;
        long? userId = null;

        var result = await _industryManager.Disable(id, tenantId, userId);

        if (!result)
            return NotFound();

        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        // int tenantId = 1;
        long? userId = null;

        var deleted = await _industryManager.Delete(
            id,
            userId
        );

        if (!deleted)
            return NotFound();

        return NoContent();
    }
}