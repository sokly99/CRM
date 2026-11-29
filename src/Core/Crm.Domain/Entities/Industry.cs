using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Crm.Domain.Entities
{
    public enum LookupStatus
    {
        Active,
        Inactive
    }
    public class Industry
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public LookupStatus Status { get; set; } = LookupStatus.Active;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }
        public bool IsDeleted { get; set; }
    }
}
