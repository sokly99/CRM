using Crm.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Crm.Application.Interfaces.Manager
{
    public interface ILeadManager
    {
        Task Create(Lead entity);
    }
}
