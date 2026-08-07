namespace TwoElements.Dto;

public sealed record ProductDto(string Id, string Slug, string Name, string Category, int Price, string ImageUrl, string Description);
public sealed record LoginRequest(string Email, string Password);
public sealed record UserDto(string Email, string Name);
public sealed record LoginResponse(string Token, UserDto User);
public sealed record CheckoutItemRequest(string ProductId, int Quantity);
public sealed record CheckoutRequest(string Email, IReadOnlyCollection<CheckoutItemRequest> Items);
public sealed record CheckoutResponse(string OrderId, int Subtotal, int Shipping, int Total, string Status);
public sealed record ErrorResponse(string Message);
