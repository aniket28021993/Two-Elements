import { ActivatedRoute } from '@angular/router';
import { Catalog } from './catalog';

describe('Catalog', () => {
  function createCatalog(category = 'all'): Catalog {
    const route = {
      snapshot: {
        data: {
          category,
          title: 'Shop All',
          intro: 'Test catalog'
        }
      }
    } as unknown as ActivatedRoute;

    return new Catalog(route);
  }

  it('increments the cart through the component method', () => {
    const catalog = createCatalog();

    catalog.addToCart();

    expect(catalog.cart()).toBe(1);
  });

  it('filters products using the route category', () => {
    const catalog = createCatalog('candle');

    expect(catalog.products.length).toBeGreaterThan(0);
    expect(catalog.products.every(product => product.category === 'candle')).toBeTrue();
  });
});
