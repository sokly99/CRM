using System.ComponentModel.DataAnnotations;
using Crm.Application.Auth.Dtos;
using Crm.Application.Users;
using Crm.Domain.Entities;

namespace Crm.Application.Auth;

public record LoginResultDto(string Token, string FullName, string Role);
public interface IPasswordService 
{ 
    bool Verify(User user, string password); 
}
public interface ITokenService 
{ 
    string Create(User user); 
}
public interface IAuthManager 
{ 
    Task<LoginResultDto?> Login(LoginDto input); 
}

public class AuthManager : IAuthManager
{
    private readonly IUserRepository _users;
    private readonly IPasswordService _passwords;
    private readonly ITokenService _tokens;

    public AuthManager(IUserRepository users, IPasswordService passwords, ITokenService tokens)
    {
        _users = users;
        _passwords = passwords;
        _tokens = tokens;
    }

    public async Task<LoginResultDto?> Login(LoginDto input)
    {
        var user = await _users.GetByEmail(input.Email);

        // Same answer for every failure, so attackers can't discover emails
        if (user == null || !user.IsActive || !_passwords.Verify(user, input.Password))
            return null;

        return new LoginResultDto(_tokens.Create(user), user.FullName, user.Role.ToString());
    }
}