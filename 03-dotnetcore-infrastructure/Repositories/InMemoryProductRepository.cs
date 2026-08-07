using TwoElements.Dto;
namespace TwoElements.Infrastructure.Repositories;
public sealed class InMemoryProductRepository : IProductRepository
{
    private static readonly ProductDto[] Products =
    [
        new("earth-wash", "earth-body-wash", "Earth Body Wash", "Body care", 2900, "/uploads/earth-wash.jpeg", "A grounding botanical cleanser with cedarwood and vetiver."),
        new("water-lotion", "water-body-lotion", "Water Body Lotion", "Body care", 2900, "/uploads/water-lotion.jpeg", "A luminous daily layer of lightweight hydration."),
        new("forest-candle", "forest-glow-candle", "Forest Glow Candle", "Candles", 3600, "/uploads/forest-candle.jpeg", "Earthy greens, moss and driftwood for a slower evening."),
        new("ritual-set", "complete-ritual-set", "The Complete Ritual Set", "Gift sets", 8900, "/uploads/ritual-set.jpeg", "A complete slow-care ritual, beautifully gathered.")
    ];
    public IReadOnlyCollection<ProductDto> GetAll() => Products;
    public ProductDto? GetBySlug(string slug) => Products.FirstOrDefault(product => product.Slug.Equals(slug, StringComparison.OrdinalIgnoreCase));
    public ProductDto? GetById(string id) => Products.FirstOrDefault(product => product.Id.Equals(id, StringComparison.OrdinalIgnoreCase));
}
