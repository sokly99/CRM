using Crm.Domain.Entities;

namespace Crm.Application.Users;

public interface ICurrentUser
{
    long UserId { get; }
    int TenantId { get; }
    string FullName { get; }
    UserRole Role { get; }
}