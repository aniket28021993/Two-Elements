using TwoElements.Infrastructure.Repositories;
using TwoElements.Infrastructure.Services;
using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddCors(options => options.AddDefaultPolicy(policy => policy.WithOrigins(builder.Configuration["CorsOrigin"] ?? "http://localhost:4200").AllowAnyHeader().AllowAnyMethod()));
builder.Services.AddSingleton<IProductRepository, InMemoryProductRepository>();
builder.Services.AddSingleton<CheckoutService>();

var app = builder.Build();
app.UseCors();
var productImages = Path.GetFullPath(Path.Combine(app.Environment.ContentRootPath, "..", "apps", "api", "uploads"));
app.UseStaticFiles(new StaticFileOptions
{
    FileProvider = new PhysicalFileProvider(productImages),
    RequestPath = "/uploads"
});
app.MapControllers();
app.Run();

public partial class Program;
