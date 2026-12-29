using Crm.Application.Auth;
using Crm.Application.Auth.Dtos;
using Microsoft.AspNetCore.Mvc;

namespace Crm.WebApi.Controllers.Auth;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthManager _auth;
    public AuthController(IAuthManager auth) => _auth = auth;

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto input)
    {
        var result = await _auth.Login(input);
        return result == null ? Unauthorized() : Ok(result);
    }
}