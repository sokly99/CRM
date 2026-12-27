using Crm.Domain.Entities;

namespace Crm.Application.Industries.Dtos;

public class GetIndustryListInput
{
    public string? Keyword { get; set; }        // search by name
    public LookupStatus? Status { get; set; }   // null = all
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 10;
}