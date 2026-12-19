using Crm.Application.Common.Dtos;
using Crm.Application.Leads.Dtos;
using Crm.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Crm.Application.Leads
{
    public interface ILeadRepository
    {

        Task<Lead> Create(Lead entity);
        Task<Lead?> GetById(int id);
        Task<PagedResultDto<Lead>> GetList(GetLeadListInput input);
        Task<Lead> Update(Lead entity);
        Task<bool> Delete(int id, long? userId);
    }
}
