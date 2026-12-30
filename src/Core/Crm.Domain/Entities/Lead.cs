using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Crm.Domain.Entities
{
    public enum LeadType
    {
        Prospect,
        Customer
    }

    public enum LeadStatus
    {
        Pending,
        Qualified,
        PotentialWin,
        Won,
        Lost,
        Churned
    }

    public class Lead
    {
        public int Id { get; protected set; }

        // Tenant
        public int IdFromTenant { get; protected set; }

        // Lead and deal status
        public LeadType Type { get; protected set; } = LeadType.Prospect;
        public LeadStatus Status { get; protected set; } = LeadStatus.Pending;

        // Lead information
        [Required, MaxLength(100)]
        public string Name { get; protected set; } = string.Empty;

        [MaxLength(25)]
        public string? Phone { get; protected set; }

        [MaxLength(64)]
        public string? Email { get; protected set; }

        [MaxLength(255)]
        public string? Address { get; protected set; }

        public string? Note { get; protected set; }

        // Ownership
        public long? AssigneeId { get; protected set; }

        // inside Lead
        [NotMapped]
        public string? AssigneeFullName { get; private set; }

        // Relationships
        public int? IndustryId { get; protected set; }
        public Industry? Industry { get; protected set; }
        public int? LeadSourceId { get; protected set; }
        public LeadSource? LeadSource { get; protected set; }

        // Audit
        public long? IdFromCreatorUser { get; protected set; }

        [MaxLength(100)]
        public string? CreatorUserFullName { get; protected set; }

        public DateTime CreatedAt { get; protected set; } = DateTime.UtcNow;
        public long? IdFromLastModifiedUser { get; protected set; }
        public DateTime? UpdatedAt { get; protected set; }
        public bool IsDeleted { get; protected set; }

        public static Lead Create(
            int idFromTenant,
            long? userId,
            string? creatorUserFullName,
            string name,
            int? industryId,
            int? leadSourceId,
            string? phone,
            string? email,
            string? address,
            string? note,
            long? assigneeId)
        {
            var lead = new Lead
            {
                IdFromTenant = idFromTenant,
                IdFromCreatorUser = userId,
                CreatorUserFullName = creatorUserFullName,
                CreatedAt = DateTime.UtcNow
            };

            lead.SetInformation(name, phone, email, address, note);
            lead.IndustryId = industryId;
            lead.LeadSourceId = leadSourceId;
            lead.AssigneeId = assigneeId;

            return lead;
        }

        public void Update(
            long? userId,
            string name,
            int? industryId,
            int? leadSourceId,
            string? phone,
            string? email,
            string? address,
            LeadStatus? status,
            string? note,
            long? assigneeId)
        {
            SetInformation(name, phone, email, address, note);
            IndustryId = industryId;
            LeadSourceId = leadSourceId;
            AssigneeId = assigneeId;
            Status = status ?? Status;
            MarkAsModified(userId);
        }

        public void ChangeStatus(LeadType type, LeadStatus status, long? userId)
        {
            Type = type;
            Status = status;
            MarkAsModified(userId);
        }

        public void AssignTo(long? assigneeId, long? userId)
        {
            AssigneeId = assigneeId;
            MarkAsModified(userId);
        }
        public void SetAssigneeName(string? name) => AssigneeFullName = name;

        public void SetLeadSource(int? leadSourceId, long? userId)
        {
            LeadSourceId = leadSourceId;
            MarkAsModified(userId);
        }

        public void Delete(long? userId)
        {
            IsDeleted = true;
            MarkAsModified(userId);
        }

        private void SetInformation(
            string name,
            string? phone,
            string? email,
            string? address,
            string? note)
        {
            if (string.IsNullOrWhiteSpace(name))
                throw new ArgumentException("Lead name is required.", nameof(name));

            Name = name.Trim();
            Phone = phone?.Trim();
            Email = email?.Trim();
            Address = address?.Trim();
            Note = note?.Trim();
        }

        private void MarkAsModified(long? userId)
        {
            IdFromLastModifiedUser = userId;
            UpdatedAt = DateTime.UtcNow;
        }
    }
}