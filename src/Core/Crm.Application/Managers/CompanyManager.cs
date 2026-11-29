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
    public class CompanyManager : ICompanyManager
    {
        public readonly ICompanyRepository _companyRepository;

        public CompanyManager(ICompanyRepository companyRepository)
        {
            _companyRepository = companyRepository;
        }

        public async Task Create(Company company)
        {
            await _companyRepository.Create(company);

            
        }
       
    }
}
