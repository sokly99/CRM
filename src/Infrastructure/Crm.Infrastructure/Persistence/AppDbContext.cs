using Crm.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Crm.Infrastructure.Persistence;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) 
        : base(options) { }

    

   // public DbSet<Company> Companies => Set<Company>();
    public DbSet<Lead> Lead => Set<Lead>();
    public DbSet<LeadAssignmentHistory> LeadAssignmentHistory => Set<LeadAssignmentHistory>();
    public DbSet<Industry> Industry => Set<Industry>();
    public DbSet<LeadSource> LeadSource => Set<LeadSource>();

    // public object User { get; internal set; }
    public DbSet<User> User => Set<User>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
       /* modelBuilder.Entity<Company>(b =>
        {
            b.ToTable("companies");
            b.HasKey(x => x.Id);
            b.Property(x => x.Name).IsRequired().HasMaxLength(200);
            b.Property(x => x.Email).HasMaxLength(200);
            b.Property(x => x.Phone).HasMaxLength(50);
            b.Property(x => x.Address).HasMaxLength(500);
         
        });
*/
        modelBuilder.Entity<Lead>(e =>
        {
            e.ToTable("leads");
            e.HasKey(x => x.Id);
            e.Property(x => x.Name).HasMaxLength(200).IsRequired();
            e.Property(x => x.Type).HasConversion<string>().HasMaxLength(20);
            e.Property(x => x.Status).HasConversion<string>().HasMaxLength(30);
            e.Property(x => x.Phone).HasMaxLength(30);
            e.Property(x => x.Email).HasMaxLength(150);
            e.Property(x => x.Address).HasMaxLength(300);

            e.HasOne(x => x.Industry)
                .WithMany()
                .HasForeignKey(x => x.IndustryId)
                .OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.LeadSource)
                .WithMany()
                .HasForeignKey(x => x.LeadSourceId)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasOne<User>()
                .WithMany()
                .HasForeignKey(x => x.AssigneeId)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasIndex(x => x.Status);
            e.HasQueryFilter(x => !x.IsDeleted);
        });

        modelBuilder.Entity<LeadAssignmentHistory>(e =>
        {
            e.ToTable("lead_assignment_histories");
            e.HasKey(x => x.Id);
            e.HasOne<Lead>()
                .WithMany()
                .HasForeignKey(x => x.LeadId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Industry>(e =>
        {
            e.ToTable("industries");
            e.HasKey(x => x.Id);
            e.Property(x => x.Name).HasMaxLength(100).IsRequired();
            e.Property(x => x.Status).HasConversion<string>().HasMaxLength(20);
            
            e.HasIndex(x => new { x.IdFromTenant, x.Name })
                .IsUnique()
                .HasFilter("\"IsDeleted\" = false");
            e.HasQueryFilter(x => !x.IsDeleted);
        });

        modelBuilder.Entity<LeadSource>(e =>
        {
            e.ToTable("lead_sources");
            e.HasKey(x => x.Id);
            e.Property(x => x.Name).HasMaxLength(150).IsRequired();
            e.Property(x => x.Status).HasConversion<string>().HasMaxLength(20);

            // Unique per tenant, ignoring soft-deleted rows
            e.HasIndex(x => new { x.IdFromTenant, x.Name }).IsUnique().HasFilter("\"IsDeleted\" = false");
            e.HasQueryFilter(x => !x.IsDeleted);
        });

        modelBuilder.Entity<User>(e =>
        {
            e.ToTable("users");
            e.HasKey(x => x.Id);
            e.Property(x => x.FullName).HasMaxLength(100).IsRequired();
            e.Property(x => x.Email).HasMaxLength(150).IsRequired();
            e.Property(x => x.PasswordHash).IsRequired();
            e.Property(x => x.Role).HasConversion<string>().HasMaxLength(20);
            e.HasIndex(x => x.Email).IsUnique();   // one account per email
        });
    }
}