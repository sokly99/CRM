using Crm.Domain.Entities;
using System.ComponentModel.DataAnnotations;


namespace Crm.Application.Leads.Dtos
{
    public class GetLeadListInput
    {
        public string? Keyword { get; set; }

        // Filters (leave empty to show all)
        public int? IndustryId { get; set; }
        public int? LeadSourceId { get; set; }
        public string? AssigneeFullName { get; set; }
        public long? AssigneeId { get; set; }
        public bool? Unassigned { get; set; }
        public LeadStatus? Status { get; set; }
        public LeadType? Type { get; set; }

        // Paging
        [Range(0, int.MaxValue)]
        public int SkipCount { get; set; } = 0;

        [Range(1, 100)]
        public int MaxResultCount { get; set; } = 10;
    }
}
