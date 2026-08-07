using System.Text;
using Microsoft.AspNetCore.Mvc;
using TwoElements.Dto;
namespace TwoElements.Api.Controllers;

[ApiController, Route("api/auth")]
public sealed class AuthController : ControllerBase
{
    [HttpPost("login")]
    public ActionResult<LoginResponse> Login(LoginRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Password) || !request.Email.Contains('@')) return BadRequest(new ErrorResponse("Enter a valid email and password."));
        var name = request.Email.Split('@')[0];
        var token = Convert.ToBase64String(Encoding.UTF8.GetBytes($"{request.Email}:{DateTimeOffset.UtcNow.AddDays(7):O}"));
        return Ok(new LoginResponse(token, new UserDto(request.Email, name)));
    }
}
