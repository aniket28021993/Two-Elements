using Microsoft.AspNetCore.Mvc;
using TwoElements.Dto;
using TwoElements.Infrastructure.Repositories;
namespace TwoElements.Api.Controllers;

[ApiController, Route("api/products")]
public sealed class ProductsController(IProductRepository products) : ControllerBase
{
    [HttpGet] public ActionResult<IReadOnlyCollection<ProductDto>> GetAll() => Ok(products.GetAll());
    [HttpGet("{slug}")] public ActionResult<ProductDto> GetBySlug(string slug) => products.GetBySlug(slug) is { } product ? Ok(product) : NotFound(new ErrorResponse("Not found"));
}
