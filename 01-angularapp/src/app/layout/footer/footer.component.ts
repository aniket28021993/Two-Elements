import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({ selector: 'app-footer', standalone: true, imports: [CommonModule], templateUrl: './footer.component.html' })
export class FooterComponent {
  readonly groups = [
    ['Shop', 'All products', 'Body care', 'Candles', 'Gift sets'],
    ['About', 'Our story', 'Ingredients', 'Sustainability', 'Journal'],
    ['Help', 'FAQs', 'Shipping & returns', 'Contact us']
  ];
}
