using Crm.Application.Auth;
using Crm.Domain.Entities;
using Microsoft.AspNetCore.Identity;

namespace Crm.Infrastructure.Auth;

public class PasswordService : IPasswordService
{
    public bool Verify(User user, string password) =>
        new PasswordHasher<User>().VerifyHashedPassword(user, user.PasswordHash, password)
            != PasswordVerificationResult.Failed;
}