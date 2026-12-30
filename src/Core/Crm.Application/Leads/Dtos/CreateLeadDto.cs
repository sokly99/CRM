using System.ComponentModel.DataAnnotations;
namespace Crm.Application.DTOs.lead
{
    public class CreateLeadDto
    {
        [Required, MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        public int? IndustryId { get; set; }

        public int? LeadSourceId { get; set; }

        [MaxLength(25)]
        public string? Phone { get; set; }

        [MaxLength(64), EmailAddress]
        public string? Email { get; set; }

        [MaxLength(255)]
        public string? Address { get; set; }

        public string? Note { get; set; }

        public long? AssigneeId { get; set; }
        public bool AllowDuplicate { get; set; }   // true = "Save anyway"
    }
}
