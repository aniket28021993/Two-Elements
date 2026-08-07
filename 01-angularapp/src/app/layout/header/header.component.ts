import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  readonly cart = inject(CartService);
  readonly menuOpen = signal(false);
  readonly navigation = ['Shop all', 'Body care', 'Candles', 'Gift sets', 'Ritual sets', 'Our story', 'Ingredients', 'Journal'];

  closeMenu(): void { this.menuOpen.set(false); }
}
