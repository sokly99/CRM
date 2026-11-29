using Crm.Application.DTOs.Commons;
using Crm.Application.DTOs.lead;
using Crm.Application.Interfaces.Repository;
using Crm.Domain.Entities;
using Crm.Infrastructure.Persistence;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Crm.Infrastructure.Repositories
{
  public class LeadRepository : ILeadRepository
    {
        private readonly AppDbContext _dbContext;
        public LeadRepository(AppDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<Lead> Create(Lead entity)
        {
            _dbContext.Lead.Add(entity);//tells EF “I want to insert this lead”. Nothing is saved yet.
            await _dbContext.SaveChangesAsync();//sends the INSERT to the database. Now it’s saved.
            return entity;
        }

       
       /* public Task<PagedResultDto<CreateLeadDto>> GetListAsync(GetLeadListInput input)
        {
            throw new NotImplementedException();
        }*/
    }
}
