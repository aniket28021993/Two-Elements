import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { CartService } from '../../core/services/cart.service';
import { formatMoney } from '../../core/services/currency';

@Component({ selector: 'app-checkout', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './checkout.component.html' })
export class CheckoutComponent {
  private readonly api = inject(ApiService); private readonly router = inject(Router);
  readonly cart = inject(CartService); readonly money = formatMoney;
  email = ''; error = '';
  submit(): void {
    const items = this.cart.lines().map(line => ({ productId: line.id, quantity: line.quantity }));
    this.api.checkout(this.email, items).subscribe({ next: () => { this.cart.clear(); void this.router.navigateByUrl('/'); }, error: () => this.error = 'We could not reserve your order. Please try again.' });
  }
}
