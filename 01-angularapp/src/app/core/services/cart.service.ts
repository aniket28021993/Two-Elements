import { Injectable, computed, signal } from '@angular/core';
import { CartLine, Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  readonly lines = signal<CartLine[]>([]);
  readonly count = computed(() => this.lines().reduce((sum, line) => sum + line.quantity, 0));
  readonly subtotal = computed(() => this.lines().reduce((sum, line) => sum + line.price * line.quantity, 0));
  readonly shipping = computed(() => this.subtotal() === 0 || this.subtotal() >= 7500 ? 0 : 700);
  readonly total = computed(() => this.subtotal() + this.shipping());

  add(product: Product): void {
    this.lines.update(lines => {
      const current = lines.find(line => line.id === product.id);
      return current
        ? lines.map(line => line.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...lines, { ...product, quantity: 1 }];
    });
  }

  adjust(productId: string, amount: number): void {
    this.lines.update(lines => lines
      .map(line => line.id === productId ? { ...line, quantity: line.quantity + amount } : line)
      .filter(line => line.quantity > 0));
  }

  clear(): void {
    this.lines.set([]);
  }
}
