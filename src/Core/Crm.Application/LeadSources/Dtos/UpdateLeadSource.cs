using System.ComponentModel.DataAnnotations;

namespace Crm.Application.LeadSources.Dtos;

public class UpdateLeadSource
{
    [Required, MaxLength(100)]
    public string Name { get; set; } = string.Empty;
}