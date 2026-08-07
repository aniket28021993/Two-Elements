import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { Product } from '../../core/models/product.model';
import { PillarsComponent } from '../../shared/pillars/pillars.component';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';

@Component({ selector: 'app-home', standalone: true, imports: [CommonModule, RouterLink, PillarsComponent, ProductCardComponent], templateUrl: './home.component.html' })
export class HomeComponent implements OnInit {
  private readonly api = inject(ApiService);
  products: Product[] = [];
  readonly rituals = ['Morning refresh', 'Night calm', 'Earth ritual', 'Water ritual'];
  ngOnInit(): void { this.api.getProducts().subscribe(products => this.products = products); }
  ritualImage(index: number): string { return this.products[index % this.products.length]?.imageUrl ?? ''; }
}
