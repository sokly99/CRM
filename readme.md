AppDbContext is your connection to PostgreSQL.
ASP.NET gives it to the constructor automatically (dependency injection).
The constructor saves it in _dbContext so the methods below can use it.

EF is short for Entity Framework Core (EF Core). It�s the library that lets your C# code talk to PostgreSQL, so you don�t write SQL by hand.

# CRM Backend

Backend for a Customer Relationship Management system for sales and client follow-up in software development companies.

## Technology

- ASP.NET Core Web API (.NET 9), C#
- Clean Architecture
- Entity Framework Core 9, PostgreSQL
- JWT authentication
- Angular frontend (separate project)

## Project structure

| Project | Responsibility |
|---|---|
| `Crm.Domain` | Entities, enums and role names |
| `Crm.Application` | DTOs, managers, interfaces and business rules |
| `Crm.Infrastructure` | EF Core, repositories, password checking, migrations |
| `Crm.WebApi` | Controllers, JWT tokens, current user, startup |

## Getting started

Requirements: .NET 9 SDK and PostgreSQL. Run these from the backend root folder.

```powershell
$api = "src/Presentation/Crm.WebApi"

dotnet user-secrets init --project $api
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Port=5432;Database=crm_system;Username=postgres;Password=<db-password>" --project $api
dotnet user-secrets set "Jwt:Key" "<random-text-of-at-least-32-characters>" --project $api
dotnet user-secrets set "Seed:Password" "<test-account-password>" --project $api

dotnet tool restore
dotnet tool run dotnet-ef database update --project src/Infrastructure/Crm.Infrastructure --startup-project $api
dotnet run --project $api
```

Swagger is at `http://localhost:<port>/swagger`. Never commit passwords or keys.

### Test accounts (development only)

Created on first run if the `users` table is empty. All use `Seed:Password`.

| Email | Role |
|---|---|
| `admin@crm.test` | Admin |
| `manager@crm.test` | SalesManager |
| `staffa@crm.test` | SalesStaff |
| `staffb@crm.test` | SalesStaff |

## Authentication

1. Call `POST /api/Auth/login` with `email` and `password`.
2. Copy the `token` from the response.
3. In Swagger, click **Authorize** and paste it.

The token holds the user ID, name, role and tenant ID, and expires after 8 hours. The API takes these values from the token, never from the request body.

## Lead assignment flow

```mermaid
flowchart TD
    A[Create lead] --> B{Who is logged in?}
    B -- Sales Staff --> C[Assign to themselves]
    B -- Manager or Admin --> D[Select a staff member]
    D --> E{Same company, active, Sales Staff?}
    E -- No --> F[400 Bad Request]
    E -- Yes --> G[Save lead and history]
    C --> G
    G --> H[Manager or Admin may reassign]
    H --> E
```

- `IdFromCreatorUser` records who entered the lead and never changes.
- `AssigneeId` records who follows up now.
- Every assignment adds a row to `lead_assignment_histories`.
- Update cannot change the assignee. Only the Assign endpoint can.

## Lead endpoints

| Method | URL | Who | Purpose |
|---|---|---|---|
| POST | `/api/Lead/create` | All roles | Create a lead |
| POST | `/api/Lead/list` | All roles | List leads with filters and paging |
| POST | `/api/Lead/get/{id}` | All roles | Get one lead |
| POST | `/api/Lead/update/{id}` | All roles | Update lead information |
| POST | `/api/Lead/delete/{id}` | Manager, Admin | Soft delete a lead |
| GET | `/api/Lead/AssignableStaff` | Manager, Admin | List active Sales Staff |
| PUT | `/api/Lead/{id}/Assign` | Manager, Admin | Reassign a lead |

Sales Staff only see and change leads assigned to them. Managers and Admins see all leads in their company.

## Status codes

| Code | Meaning |
|---|---|
| 400 | Invalid input, such as an unusable assignee |
| 401 | Not logged in |
| 403 | Role not allowed |
| 404 | Lead not found, or not yours |

## Known limitations

- Creating, updating and deleting industries and lead sources is open to any logged-in user.
- `IndustryId` and `LeadSourceId` are not yet checked against the user's company.
- Lead responses show the assignee ID, not the name.
- No API yet for viewing assignment history.
- Angular login and assignment screens are not built yet.