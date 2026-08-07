using TwoElements.Dto;
using TwoElements.Infrastructure.Repositories;
namespace TwoElements.Infrastructure.Services;
public sealed class CheckoutService(IProductRepository products)
{
    public CheckoutResponse Create(CheckoutRequest request)
    {
        var subtotal = request.Items.Sum(item => (products.GetById(item.ProductId)?.Price ?? 0) * item.Quantity);
        var shipping = subtotal >= 7500 ? 0 : 700;
        return new($"TE-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds().ToString()[^6..]}", subtotal, shipping, subtotal + shipping, "pending_payment");
    }
}
