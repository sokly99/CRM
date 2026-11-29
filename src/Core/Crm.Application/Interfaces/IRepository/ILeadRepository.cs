using Crm.Application.DTOs.Commons;
using Crm.Application.DTOs.lead;
using Crm.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Crm.Application.Interfaces.Repository
{
    public interface ILeadRepository
    {
        Task<Lead> Create(Lead entity);
        /*Task<PagedResultDto<CreateLeadDto>> GetListAsync(GetLeadListInput input);*/
    }
}
