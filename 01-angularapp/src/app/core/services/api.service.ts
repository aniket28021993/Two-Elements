import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>('/api/products');
  }

  login(email: string, password: string): Observable<unknown> {
    return this.http.post('/api/auth/login', { email, password });
  }

  checkout(email: string, items: { productId: string; quantity: number }[]): Observable<unknown> {
    return this.http.post('/api/checkout', { email, items });
  }
}
