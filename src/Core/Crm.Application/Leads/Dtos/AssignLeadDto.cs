using System.ComponentModel.DataAnnotations;

namespace Crm.Application.Leads.Dtos;

public class AssignLeadDto
{
    [Required]
    public long? AssigneeId { get; set; }
}