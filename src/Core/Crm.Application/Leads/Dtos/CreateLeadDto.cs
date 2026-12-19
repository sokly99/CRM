using Crm.Domain.Entities;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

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

        public int? AssigneeId { get; set; }
    }
}
