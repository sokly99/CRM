using System.ComponentModel.DataAnnotations;

namespace Crm.Application.Industries.Dtos;

public class UpdateIndustryDto
{
    [Required, MaxLength(100)]
    public string Name { get; set; } = string.Empty;
}