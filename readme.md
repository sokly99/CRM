AppDbContext is your connection to PostgreSQL.
ASP.NET gives it to the constructor automatically (dependency injection).
The constructor saves it in _dbContext so the methods below can use it.

EF is short for Entity Framework Core (EF Core). It’s the library that lets your C# code talk to PostgreSQL, so you don’t write SQL by hand.