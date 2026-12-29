namespace Crm.Domain.Entities;

public enum UserRole
{
    Admin,
    SalesManager,
    SalesStaff
}

public class User
{
    public long Id { get; protected set; }
    public int IdFromTenant { get; protected set; }
    public string FullName { get; protected set; } = string.Empty;
    public string Email { get; protected set; } = string.Empty;
    public string PasswordHash { get; protected set; } = string.Empty;
    public UserRole Role { get; protected set; }
    public bool IsActive { get; protected set; } = true;
    public DateTime CreatedAt { get; protected set; } = DateTime.UtcNow;

    public static User Create(int idFromTenant, string fullName, string email, UserRole role)
    {
        if (string.IsNullOrWhiteSpace(fullName))
            throw new ArgumentException("Full name is required.", nameof(fullName));
        if (string.IsNullOrWhiteSpace(email))
            throw new ArgumentException("Email is required.", nameof(email));

        return new User
        {
            IdFromTenant = idFromTenant,
            FullName = fullName.Trim(),
            Email = email.Trim().ToLowerInvariant(),
            Role = role
        };
    }
    public void SetPasswordHash(string passwordHash) => PasswordHash = passwordHash;

    public void Deactivate() => IsActive = false;

    public bool CanBeAssignedLeads() => IsActive && Role == UserRole.SalesStaff;
}