using Crm.Domain.Entities;

namespace Crm.Application.Industries.Dtos;

public class IndustryDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public LookupStatus Status { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
}