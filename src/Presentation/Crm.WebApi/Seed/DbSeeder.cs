using Crm.Domain.Entities;
using Crm.Infrastructure.Persistence;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Crm.WebApi.Seed;

public static class DbSeeder
{
    public static async Task SeedUsersAsync(IServiceProvider services, string password)
    {
        using var scope = services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

        if (await db.User.AnyAsync()) return;   // seed only once

        var users = new[]
        {
            User.Create(1, "Test Admin", "admin@crm.test", UserRole.Admin),
            User.Create(1, "Test Manager", "manager@crm.test", UserRole.SalesManager),
            User.Create(1, "Staff A", "staffa@crm.test", UserRole.SalesStaff),
            User.Create(1, "Staff B", "staffb@crm.test", UserRole.SalesStaff)
        };

        var hasher = new PasswordHasher<User>();
        foreach (var user in users)
            user.SetPasswordHash(hasher.HashPassword(user, password));

        db.User.AddRange(users);
        await db.SaveChangesAsync();
    }
}