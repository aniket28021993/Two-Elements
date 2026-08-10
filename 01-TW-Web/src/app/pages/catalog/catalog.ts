import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PRODUCTS } from '../../product-data';

@Component({ selector:'app-catalog', templateUrl:'./catalog.html', styleUrl:'./catalog.css' })
export class Catalog {
  readonly cart = signal(0);
  readonly title: string;
  readonly intro: string;
  readonly products;
  constructor(route: ActivatedRoute) {
    const category = route.snapshot.data['category'] as string;
    this.title = route.snapshot.data['title'];
    this.intro = route.snapshot.data['intro'];
    this.products = category === 'all' ? PRODUCTS : PRODUCTS.filter(product => product.category === category);
  }

  addToCart(): void {
    this.cart.update(count => count + 1);
  }
}
