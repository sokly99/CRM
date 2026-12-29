namespace Crm.Domain.Entities;

public class LeadAssignmentHistory
{
    public long Id { get; protected set; }
    public int LeadId { get; protected set; }
    public long? PreviousAssigneeId { get; protected set; }   // null the first time
    public long NewAssigneeId { get; protected set; }
    public long AssignedByUserId { get; protected set; }
    public DateTime AssignedAt { get; protected set; } = DateTime.UtcNow;

    public static LeadAssignmentHistory Create(
        int leadId, long? previousAssigneeId, long newAssigneeId, long assignedByUserId) =>
        new()
        {
            LeadId = leadId,
            PreviousAssigneeId = previousAssigneeId,
            NewAssigneeId = newAssigneeId,
            AssignedByUserId = assignedByUserId
        };
}