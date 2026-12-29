using Crm.Domain.Entities;
using System.ComponentModel.DataAnnotations;
namespace Crm.Application.Leads.Dtos
{
    public class UpdateLeadDto
    {
        [Required, MaxLength(200)]
        public string Name { get; set; } = string.Empty;

        public int? IndustryId { get; set; }
        public int? LeadSourceId { get; set; }

        [MaxLength(30)]
        public string? Phone { get; set; }

        [EmailAddress, MaxLength(150)]
        public string? Email { get; set; }

        [MaxLength(300)]
        public string? Address { get; set; }

        public LeadStatus? Status { get; set; }
        public string? Note { get; set; }
        public long? AssigneeId { get; set; }
    }
}
