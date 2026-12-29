
using Crm.Application.Auth;
using Crm.Application.Industries;
using Crm.Application.Leads;
using Crm.Application.LeadSources;
using Crm.Application.Users;
using Crm.Infrastructure.Auth;
using Crm.Infrastructure.Persistence;
using Crm.Infrastructure.Repository;
using Crm.WebApi.Auth;
using Crm.WebApi.Seed;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using System.Text;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);



builder.Services.AddControllers()
    .AddJsonOptions(o => o.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(o =>
{
    o.SwaggerDoc("v1", new() { Title = "CRM API", Version = "v1" });

    o.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header
    });
    
    o.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference { Type = ReferenceType.SecurityScheme, Id = "Bearer" }
            },
            Array.Empty<string>()
        }
    });
});

builder.Services.AddCors(o => o.AddPolicy("Angular", p =>
    p.WithOrigins("http://localhost:4200")
     .AllowAnyHeader()
     .AllowAnyMethod()));

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("DefaultConnection")
    )
);

builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<ICurrentUser, CurrentUser>();


builder.Services.AddScoped<IUserRepository, UserRepository>();




//builder.Services.AddScoped<ICompanyRepository, CompanyRepository>();
builder.Services.AddScoped<ILeadRepository, LeadRepository>();

//builder.Services.AddScoped<ICompanyManager, CompanyManager>();
builder.Services.AddScoped<ILeadManager, LeadManager>();

builder.Services.AddScoped<IIndustryManager, IndustryManager>();
builder.Services.AddScoped<IIndustryRepository, IndustryRepository>();

builder.Services.AddScoped<ILeadSourceRepository, LeadSourceRepository>();
builder.Services.AddScoped<ILeadSourceManager, LeadSourceManager>();


// JWT ==============

builder.Services.AddScoped<IAuthManager, AuthManager>();
builder.Services.AddScoped<IPasswordService, PasswordService>();
builder.Services.AddScoped<ITokenService, TokenService>();

var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("Jwt:Key is missing.");

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters
    {
        ValidIssuer = TokenService.Issuer,
        ValidAudience = TokenService.Audience,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey))
    });

// ========================================

var app = builder.Build();

// New: create the test accounts (development only, runs once)
if (app.Environment.IsDevelopment())
{
    var seedPassword = app.Configuration["Seed:Password"];
    if (!string.IsNullOrWhiteSpace(seedPassword))
        await DbSeeder.SeedUsersAsync(app.Services, seedPassword);
}

// app.UseCors();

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

app.UseAuthentication();   // who are you?
app.UseAuthorization();    // what may you do?

app.UseAuthorization();
app.MapControllers();

app.Run();