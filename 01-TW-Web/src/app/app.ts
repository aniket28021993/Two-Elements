import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly cartCount = signal(0);
  readonly menuOpen = signal(false);

  closeMenu(): void { this.menuOpen.set(false); }
  incrementCart(): void { this.cartCount.update(count => count + 1); }
}
