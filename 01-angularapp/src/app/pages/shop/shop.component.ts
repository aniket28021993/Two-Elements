import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { Product } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';

@Component({ selector: 'app-shop', standalone: true, imports: [CommonModule, ProductCardComponent], templateUrl: './shop.component.html' })
export class ShopComponent implements OnInit {
  private readonly api = inject(ApiService);
  products: Product[] = [];
  readonly filters = ['Body care', 'Candles', 'Gift sets', 'Morning refresh', 'Night calm'];
  ngOnInit(): void { this.api.getProducts().subscribe(products => this.products = products); }
}
