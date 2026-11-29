using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Crm.Domain.Entities
{
    public  class Company
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public string Name { get; set; } = string.Empty;
        public string? Email { get; set; }
        public string? Phone { get; set; }
        public string? Address { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;


        public static Company Create(string name, string? email, string? phone, string? address)
        {
            return new Company
            {
                Id = Guid.NewGuid(),
                Name = name,
                Email = email,
                Phone = phone,
                Address = address
            };
        }

        public void Update(string name, string? email, string? phone, string? address)
        {
            Name = name;
            Email = email;
            Phone = phone;
            Address = address;
        }
    }


}
