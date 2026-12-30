using Crm.Domain.Entities;

namespace Crm.Application.Users;

public interface IUserRepository
{
    Task<User?> GetByEmail(string email);                     // login
    Task<User?> GetById(long id, int tenantId);               // check an assignee
    Task<List<User>> GetActiveSalesStaff(int tenantId);       // dropdown

    Task<Dictionary<long, string>> GetNames(List<long> ids);
}