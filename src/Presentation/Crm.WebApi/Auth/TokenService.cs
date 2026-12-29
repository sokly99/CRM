using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Crm.Application.Auth;
using Crm.Domain.Entities;
using Microsoft.IdentityModel.Tokens;

namespace Crm.WebApi.Auth;

public class TokenService : ITokenService
{
    public const string Issuer = "crm-api";
    public const string Audience = "crm-web";

    private readonly IConfiguration _config;
    public TokenService(IConfiguration config) => _config = config;

    public string Create(User user)
    {
        // Claims: facts about the user, stored inside the token
        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.FullName),
            new Claim(ClaimTypes.Role, user.Role.ToString()),
            new Claim("tenant_id", user.IdFromTenant.ToString())
        };

        // The signature stops anyone from editing the token
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]!));
        var token = new JwtSecurityToken(
            Issuer, Audience, claims,
            expires: DateTime.UtcNow.AddHours(8),
            signingCredentials: new SigningCredentials(key, SecurityAlgorithms.HmacSha256));

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}