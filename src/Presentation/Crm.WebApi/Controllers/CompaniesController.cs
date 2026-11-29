using Crm.Application.DTOs.Companies;
using Crm.Application.Interfaces.Manager;
using Crm.Application.Interfaces.Repository;
using Crm.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace Crm.WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CompaniesController : ControllerBase
    {

        private readonly ICompanyRepository _companyRepository;
        private readonly ICompanyManager _companyManager;

        public CompaniesController(ICompanyRepository companyRepository, ICompanyManager companyManager)
        {
            _companyRepository = companyRepository;
            _companyManager = companyManager;
        }
        [HttpPost]
        public async Task<string?> Create(CreateCompanyInput input)
        {
            var company = Company.Create(
                input.Name, 
                input.Email,
                input.Phone, 
                input.Address);

            await _companyManager.Create(company);

            return null;


        }

    }
}
