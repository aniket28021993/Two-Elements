import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { formatMoney } from '../../core/services/currency';

@Component({ selector: 'app-cart', standalone: true, imports: [CommonModule, RouterLink], templateUrl: './cart.component.html' })
export class CartComponent {
  readonly cart = inject(CartService);
  readonly money = formatMoney;
}
