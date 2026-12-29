using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Crm.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddLeadAssignment : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<long>(
                name: "AssigneeId",
                table: "leads",
                type: "bigint",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "integer",
                oldNullable: true);

            migrationBuilder.CreateTable(
                name: "lead_assignment_histories",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    LeadId = table.Column<int>(type: "integer", nullable: false),
                    PreviousAssigneeId = table.Column<long>(type: "bigint", nullable: true),
                    NewAssigneeId = table.Column<long>(type: "bigint", nullable: false),
                    AssignedByUserId = table.Column<long>(type: "bigint", nullable: false),
                    AssignedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_lead_assignment_histories", x => x.Id);
                    table.ForeignKey(
                        name: "FK_lead_assignment_histories_leads_LeadId",
                        column: x => x.LeadId,
                        principalTable: "leads",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_leads_AssigneeId",
                table: "leads",
                column: "AssigneeId");

            migrationBuilder.CreateIndex(
                name: "IX_lead_assignment_histories_LeadId",
                table: "lead_assignment_histories",
                column: "LeadId");

            migrationBuilder.AddForeignKey(
                name: "FK_leads_users_AssigneeId",
                table: "leads",
                column: "AssigneeId",
                principalTable: "users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_leads_users_AssigneeId",
                table: "leads");

            migrationBuilder.DropTable(
                name: "lead_assignment_histories");

            migrationBuilder.DropIndex(
                name: "IX_leads_AssigneeId",
                table: "leads");

            migrationBuilder.AlterColumn<int>(
                name: "AssigneeId",
                table: "leads",
                type: "integer",
                nullable: true,
                oldClrType: typeof(long),
                oldType: "bigint",
                oldNullable: true);
        }
    }
}
