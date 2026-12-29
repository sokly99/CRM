using Crm.Application.Industries;
using Crm.Application.Industries.Dtos;
using Crm.Domain.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Crm.WebApi.Controllers.Industries;

[Authorize]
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
    public async Task<IActionResult> ListIndustry([FromQuery] GetIndustryListInput input)
    {
        var result = await _industryManager.ListIndustry(input);

        return Ok(result);
    }
    
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        // int tenantId = 1; // Temporary for local testing

        var industry = await _industryManager.GetById(id);

        if (industry == null)
            return NotFound();

        return Ok(industry);
    }
    
[Authorize(Roles = Roles.Admin + "," + Roles.SalesManager)]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateIndustryDto input)
    {

        var industry = await _industryManager.Create(input);
        return Ok(industry);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id,  UpdateIndustryDto input)
    {
        var industry = await _industryManager.Update(id, input);
        if (industry == null)
        {
            return NotFound();
        } 

        return Ok(industry);
    }
    [HttpPut("{id:int}/enable")]
    public async Task<IActionResult> Enable(int id)
    {
        var result = await _industryManager.Enable(id);

        if (result == null)
            return NotFound();

        return NoContent();
    }

    [HttpPut("{id:int}/disable")]
    public async Task<IActionResult> Disable(int id)
    {
        var result = await _industryManager.Disable(id);

        if (result == null)
            return NotFound();

        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {

        var deleted = await _industryManager.Delete(id);

        if (!deleted)
        {
            return NotFound();
        }

        return NoContent();
    }
}