using System.Security.Claims;
using Crm.Application.Users;
using Crm.Domain.Entities;

namespace Crm.WebApi.Auth;

public class CurrentUser : ICurrentUser
{
    private readonly IHttpContextAccessor _http;
    public CurrentUser(IHttpContextAccessor http) => _http = http;

    // Reads one value from the verified token
    private string Claim(string type) =>
        _http.HttpContext?.User.FindFirstValue(type)
        ?? throw new UnauthorizedAccessException($"Missing claim: {type}");

    public long UserId => long.Parse(Claim(ClaimTypes.NameIdentifier));
    public int TenantId => int.Parse(Claim("tenant_id"));
    public string FullName => Claim(ClaimTypes.Name);
    public UserRole Role => Enum.Parse<UserRole>(Claim(ClaimTypes.Role));
}

// This for assign lead