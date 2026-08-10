import { Component, signal } from '@angular/core';

interface Product {
  name: string;
  note: string;
  price: number;
  image: string;
  badge?: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly cartCount = signal(0);
  readonly menuOpen = signal(false);
  readonly email = signal('');
  readonly subscribed = signal(false);

  readonly products: Product[] = [
    { name: 'Earth Body Wash', note: 'Cedarwood & Vetiver', price: 29, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85', badge: 'BEST SELLER' },
    { name: 'Water Body Lotion', note: 'Sea Salt & Jasmine', price: 32, image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=700&q=85' },
    { name: 'Forest Glow Candle', note: 'Moss & Amber', price: 36, image: 'https://images.unsplash.com/photo-1602874801006-e26d09d9383d?auto=format&fit=crop&w=700&q=85' },
    { name: 'Earth Body Scrub', note: 'Walnut & Cedarwood', price: 34, image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85' }
  ];

  addToCart(): void {
    this.cartCount.update(value => value + 1);
  }

  subscribe(email: string): void {
    if (email.trim().includes('@')) this.subscribed.set(true);
  }
}
