using Crm.Application.Users;
using Crm.Domain.Entities;
using Crm.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Crm.Infrastructure.Repository;

public class UserRepository : IUserRepository
{
    private readonly AppDbContext _dbContext;

    public UserRepository(AppDbContext dbContext) => _dbContext = dbContext;

    public Task<User?> GetByEmail(string email)
    {
        var normalized = email.Trim().ToLowerInvariant();
        return _dbContext.User.FirstOrDefaultAsync(x => x.Email == normalized);
    }

    public Task<User?> GetById(long id, int tenantId) =>
        _dbContext.User.FirstOrDefaultAsync(x => x.Id == id && x.IdFromTenant == tenantId);

    public Task<List<User>> GetActiveSalesStaff(int tenantId) =>
        _dbContext.User.AsNoTracking()
            .Where(x => x.IdFromTenant == tenantId
                     && x.IsActive
                     && x.Role == UserRole.SalesStaff)
            .OrderBy(x => x.FullName)
            .ToListAsync();

    public async Task<Dictionary<long, string>> GetNames(List<long> ids)
        {
            return await _dbContext.User
                .Where(u => ids.Contains(u.Id))
                .ToDictionaryAsync(u => u.Id, u => u.FullName);
        }
}