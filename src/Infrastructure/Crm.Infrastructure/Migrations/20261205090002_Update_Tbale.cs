using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Crm.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class Update_Tbale : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "companies");

            migrationBuilder.DropIndex(
                name: "IX_lead_sources_Name",
                table: "lead_sources");

            migrationBuilder.DropIndex(
                name: "IX_industries_Name",
                table: "industries");

            migrationBuilder.AddColumn<string>(
                name: "CreatorUserFullName",
                table: "leads",
                type: "character varying(100)",
                maxLength: 100,
                nullable: true);

            migrationBuilder.AddColumn<long>(
                name: "IdFromCreatorUser",
                table: "leads",
                type: "bigint",
                nullable: true);

            migrationBuilder.AddColumn<long>(
                name: "IdFromLastModifiedUser",
                table: "leads",
                type: "bigint",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "IdFromTenant",
                table: "leads",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<long>(
                name: "IdFromCreatorUser",
                table: "lead_sources",
                type: "bigint",
                nullable: true);

            migrationBuilder.AddColumn<long>(
                name: "IdFromLastModifiedUser",
                table: "lead_sources",
                type: "bigint",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "IdFromTenant",
                table: "lead_sources",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<long>(
                name: "IdFromCreatorUser",
                table: "industries",
                type: "bigint",
                nullable: true);

            migrationBuilder.AddColumn<long>(
                name: "IdFromLastModifiedUser",
                table: "industries",
                type: "bigint",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "IdFromTenant",
                table: "industries",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateIndex(
                name: "IX_lead_sources_Name",
                table: "lead_sources",
                column: "Name",
                unique: true,
                filter: "\"IsDeleted\" = false");

            migrationBuilder.CreateIndex(
                name: "IX_industries_Name",
                table: "industries",
                column: "Name",
                unique: true,
                filter: "\"IsDeleted\" = false");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_lead_sources_Name",
                table: "lead_sources");

            migrationBuilder.DropIndex(
                name: "IX_industries_Name",
                table: "industries");

            migrationBuilder.DropColumn(
                name: "CreatorUserFullName",
                table: "leads");

            migrationBuilder.DropColumn(
                name: "IdFromCreatorUser",
                table: "leads");

            migrationBuilder.DropColumn(
                name: "IdFromLastModifiedUser",
                table: "leads");

            migrationBuilder.DropColumn(
                name: "IdFromTenant",
                table: "leads");

            migrationBuilder.DropColumn(
                name: "IdFromCreatorUser",
                table: "lead_sources");

            migrationBuilder.DropColumn(
                name: "IdFromLastModifiedUser",
                table: "lead_sources");

            migrationBuilder.DropColumn(
                name: "IdFromTenant",
                table: "lead_sources");

            migrationBuilder.DropColumn(
                name: "IdFromCreatorUser",
                table: "industries");

            migrationBuilder.DropColumn(
                name: "IdFromLastModifiedUser",
                table: "industries");

            migrationBuilder.DropColumn(
                name: "IdFromTenant",
                table: "industries");

            migrationBuilder.CreateTable(
                name: "companies",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Address = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    Email = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: true),
                    Name = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    Phone = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_companies", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_lead_sources_Name",
                table: "lead_sources",
                column: "Name",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_industries_Name",
                table: "industries",
                column: "Name",
                unique: true);
        }
    }
}
