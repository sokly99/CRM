using Crm.Domain.Entities;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Crm.Application.Leads.Dtos
{
    public class GetLeadListInput
    {
        public string? Keyword { get; set; }

        // Filters (leave empty to show all)
        public int? IndustryId { get; set; }
        public int? LeadSourceId { get; set; }
        public int? AssigneeId { get; set; }
        public LeadStatus? Status { get; set; }
        public LeadType? Type { get; set; }

        // Paging
        [Range(0, int.MaxValue)]
        public int SkipCount { get; set; } = 0;

        [Range(1, 100)]
        public int MaxResultCount { get; set; } = 10;
    }
}
