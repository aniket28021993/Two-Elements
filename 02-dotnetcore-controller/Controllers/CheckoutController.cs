using Microsoft.AspNetCore.Mvc;
using TwoElements.Dto;
using TwoElements.Infrastructure.Services;
namespace TwoElements.Api.Controllers;

[ApiController, Route("api/checkout")]
public sealed class CheckoutController(CheckoutService checkout) : ControllerBase
{
    [HttpPost]
    public ActionResult<CheckoutResponse> Create(CheckoutRequest request)
    {
        if (!request.Email.Contains('@') || request.Items.Count == 0 || request.Items.Any(item => item.Quantity < 1)) return BadRequest(new ErrorResponse("Checkout information is incomplete."));
        return Created(string.Empty, checkout.Create(request));
    }
}
