import { Component, input, inject } from '@angular/core';
import { Product } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart.service';
import { formatMoney } from '../../core/services/currency';

@Component({ selector: 'app-product-card', standalone: true, templateUrl: './product-card.component.html' })
export class ProductCardComponent {
  readonly product = input.required<Product>();
  private readonly cart = inject(CartService);
  readonly money = formatMoney;
  add(): void { this.cart.add(this.product()); }
}
