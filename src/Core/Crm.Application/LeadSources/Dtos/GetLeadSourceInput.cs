using Crm.Domain.Entities;

namespace Crm.Application.LeadSources.Dtos;

public class GetLeadSourceInput
{
    public string? Keyword { get; set; }

    public LookupStatus? Status { get; set; }

    public int SkipCount { get; set; } = 0;

    public int MaxResultCount { get; set; } = 10;
}