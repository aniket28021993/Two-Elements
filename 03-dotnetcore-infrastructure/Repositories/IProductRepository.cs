using TwoElements.Dto;
namespace TwoElements.Infrastructure.Repositories;
public interface IProductRepository { IReadOnlyCollection<ProductDto> GetAll(); ProductDto? GetBySlug(string slug); ProductDto? GetById(string id); }
