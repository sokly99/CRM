using System;
using System.ComponentModel.DataAnnotations;

namespace Crm.Domain.Entities
{
    public enum LookupStatus
    {
        Active,
        Inactive
    }

    public class Industry
    {
        public int Id { get; protected set; }

        // Tenant
        public int IdFromTenant { get; protected set; }

        // Information
        [Required, MaxLength(100)]
        public string Name { get; protected set; } = string.Empty;

        public LookupStatus Status { get; protected set; } = LookupStatus.Active;
        

        // Audit
        public long? IdFromCreatorUser { get; protected set; }
        public DateTime CreatedAt { get; protected set; } = DateTime.UtcNow;
        public long? IdFromLastModifiedUser { get; protected set; }
        public DateTime? UpdatedAt { get; protected set; }
        public bool IsDeleted { get; protected set; }

        public static Industry Create(int idFromTenant, long? userId, string name)
        {
            var industry = new Industry
            {
                IdFromTenant = idFromTenant,
                IdFromCreatorUser = userId,
                CreatedAt = DateTime.UtcNow
            };

            industry.SetName(name);

            return industry;
        }

        public void Update(long? userId, string name)
        {
            SetName(name);
            MarkAsModified(userId);
        }

        public void Enable(long? userId)
        {
            Status = LookupStatus.Active;
            MarkAsModified(userId);
        }

        public void Disable(long? userId)
        {
            Status = LookupStatus.Inactive;
            MarkAsModified(userId);
        }

        public void Delete(long? userId)
        {
            IsDeleted = true;
            MarkAsModified(userId);
        }

        private void SetName(string name)
        {
            if (string.IsNullOrWhiteSpace(name))
                throw new ArgumentException("Industry name is required.", nameof(name));

            Name = name.Trim();
        }

        private void MarkAsModified(long? userId)
        {
            IdFromLastModifiedUser = userId;
            UpdatedAt = DateTime.UtcNow;
        }
    }
}