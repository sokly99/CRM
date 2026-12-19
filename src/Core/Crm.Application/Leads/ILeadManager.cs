using Crm.Application.Common.Dtos;
using Crm.Application.DTOs.lead;
using Crm.Application.Leads.Dtos;
using Crm.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Crm.Application.Leads
{
    public interface ILeadManager
    {
        Task<Lead> Create(CreateLeadDto input);
        Task<Lead?> GetById(int id);
        Task<PagedResultDto<Lead>> GetList(GetLeadListInput input);
        Task<Lead?> Update(int id, UpdateLeadDto input);
        Task<bool> Delete(int id);
    }
}
