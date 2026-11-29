using Crm.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Crm.Application.Interfaces.Repository
{
    public interface ICompanyRepository
    {
      //  IQueryable<Company> GetAll();
        Task Create(Company company);
       
    }
}
