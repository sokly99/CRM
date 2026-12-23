using System.ComponentModel.DataAnnotations;

namespace Crm.Application.LeadSources.Dtos;
public class CreateLeadSource
{
    [Required, MaxLength(100)]
    public string Name { get; set; } = string.Empty;
}