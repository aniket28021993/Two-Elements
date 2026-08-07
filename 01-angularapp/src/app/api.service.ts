import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  products(): Observable<Product[]> { return this.http.get<Product[]>('/api/products'); }
  login(email: string, password: string): Observable<unknown> { return this.http.post('/api/auth/login', { email, password }); }
  checkout(email: string, items: { productId: string; quantity: number }[]): Observable<unknown> { return this.http.post('/api/checkout', { email, items }); }
}
