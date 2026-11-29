using Crm.Application.Interfaces.Manager;
using Crm.Application.Interfaces.Repository;
using Crm.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Crm.Application.Managers
{
    public class LeadManager:ILeadManager
    {
        private readonly ILeadRepository _leadRepository;

        public LeadManager(ILeadRepository leadRepository)
        {
            _leadRepository = leadRepository;
        }

        public async Task Create(Lead entity)
        {
          await _leadRepository.Create(entity);
        }
    }
}
