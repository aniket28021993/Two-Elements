import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from './api.service';
import { CartLine, Page, Product } from './models';

@Component({ selector: 'app-root', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './app.component.html' })
export class AppComponent implements OnInit {
  private readonly api = inject(ApiService);
  products: Product[] = []; cart: CartLine[] = []; page: Page = 'home'; menuOpen = false; notice = '';
  email = ''; password = ''; loginMessage = ''; checkoutEmail = '';

  ngOnInit(): void { this.api.products().subscribe({ next: value => this.products = value, error: () => this.notice = 'The collection could not be loaded.' }); }
  get count(): number { return this.cart.reduce((sum, line) => sum + line.quantity, 0); }
  get subtotal(): number { return this.cart.reduce((sum, line) => sum + line.price * line.quantity, 0); }
  get shipping(): number { return this.subtotal === 0 || this.subtotal >= 7500 ? 0 : 700; }
  money(cents: number): string { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(cents / 100); }
  go(page: Page): void { this.page = page; this.menuOpen = false; window.scrollTo({ top: 0, behavior: 'smooth' }); }
  add(product: Product): void { const line = this.cart.find(item => item.id === product.id); line ? line.quantity++ : this.cart.push({ ...product, quantity: 1 }); this.showNotice(`${product.name} added to your ritual.`); }
  adjust(line: CartLine, amount: number): void { line.quantity += amount; if (line.quantity < 1) this.cart = this.cart.filter(item => item.id !== line.id); }
  image(product: Product): string { return product.imageUrl; }
  duplicateProducts(): Product[] { return [...this.products, ...this.products]; }
  login(): void { this.api.login(this.email, this.password).subscribe({ next: () => { this.loginMessage = 'Welcome back.'; setTimeout(() => this.go('home'), 600); }, error: () => this.loginMessage = 'Use a valid email and password to continue.' }); }
  checkout(): void { this.api.checkout(this.checkoutEmail, this.cart.map(({ id, quantity }) => ({ productId: id, quantity }))).subscribe({ next: () => { this.cart = []; this.go('home'); this.showNotice('Order reserved — payment gateway comes next.'); }, error: () => this.showNotice('We could not reserve your order. Please try again.') }); }
  private showNotice(message: string): void { this.notice = message; setTimeout(() => this.notice = '', 2500); }
}
