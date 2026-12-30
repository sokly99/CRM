namespace Crm.Application.Leads;

public class DuplicateLeadException : Exception
{
    public List<int> LeadIds { get; }

    public DuplicateLeadException(List<int> leadIds)
        : base("A lead with this phone or email already exists.")
    {
        LeadIds = leadIds;
    }
}