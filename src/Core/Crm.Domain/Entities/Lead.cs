using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Crm.Domain.Entities
{
    public enum LeadType {
        Prospect, 
        Customer 
    }

    public enum LeadStatus {
        Pending,
        Qualified, 
        PotentialWin,
        Won, 
        Lost,
        Churned 
    }
    public class Lead
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public LeadType Type { get; set; } = LeadType.Prospect;
        public LeadStatus Status { get; set; } = LeadStatus.Pending;

        public int? IndustryId { get; set; }
        public Industry? Industry { get; set; }

        public int? LeadSourceId { get; set; }
        public LeadSource? LeadSource { get; set; }

        public string? Phone { get; set; }
        public string? Email { get; set; }
        public string? Address { get; set; }
        public string? Note { get; set; }
        public int? AssigneeId { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }
        public bool IsDeleted { get; set; }




        public static Lead Create(
            string name,
            int? industryId,
            int? leadSourceId,
            string? phone,
            string? email,
            string? address,
            string? note,
            int? assigneeId)

        { 
            return new Lead
            {
                Name = name.Trim(),
                Type = LeadType.Prospect,
                Status = LeadStatus.Pending,
                IndustryId = industryId,
                LeadSourceId = leadSourceId,
                Phone = phone,
                Email = email,
                Address = address,
                Note = note,
                AssigneeId = assigneeId,
                CreatedAt = DateTime.UtcNow
            };
        }


        public void Update(string name, int? industryId, int? leadSourceId,
    string? phone, string? email, string? address,
    LeadStatus? status, string? note, int? assigneeId)
        {
            Name = name;
            IndustryId = industryId;
            LeadSourceId = leadSourceId;
            Phone = phone;
            Email = email;
            Address = address;
            if (status.HasValue) Status = status.Value;
            Note = note;
            AssigneeId = assigneeId;
        }

    }
}
