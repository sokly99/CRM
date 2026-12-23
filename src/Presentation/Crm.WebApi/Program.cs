
using Crm.Application.Industries;
using Crm.Application.Leads;
using Crm.Application.LeadSources;
using Crm.Infrastructure.Persistence;
using Crm.Infrastructure.Repository;
using Microsoft.EntityFrameworkCore;
using System.Text.Json.Serialization;
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers()
    .AddJsonOptions(o => o.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(o =>
{
    o.SwaggerDoc("v1", new() { Title = "CRM API", Version = "v1" });
});

builder.Services.AddCors(o => o.AddPolicy("Angular", p =>
    p.WithOrigins("http://localhost:55554")
     .AllowAnyHeader()
     .AllowAnyMethod()));

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));


//builder.Services.AddScoped<ICompanyRepository, CompanyRepository>();
builder.Services.AddScoped<ILeadRepository, LeadRepository>();

//builder.Services.AddScoped<ICompanyManager, CompanyManager>();
builder.Services.AddScoped<ILeadManager, LeadManager>();

builder.Services.AddScoped<IIndustryManager, IndustryManager>();
builder.Services.AddScoped<IIndustryRepository, IndustryRepository>();

builder.Services.AddScoped<ILeadSourceRepository, LeadSourceRepository>();
builder.Services.AddScoped<ILeadSourceManager, LeadSourceManager>();



var app = builder.Build();

app.UseCors();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(o =>
    {
        o.SwaggerEndpoint("/swagger/v1/swagger.json", "CRM API v1");
        o.DocumentTitle = "CRM API";
    });
}

app.UseCors("Angular");
app.UseAuthorization();
app.MapControllers();

app.Run();