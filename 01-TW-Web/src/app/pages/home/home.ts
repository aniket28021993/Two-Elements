import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTS } from '../../product-data';

@Component({ selector:'app-home', imports:[RouterLink], templateUrl:'./home.html', styleUrl:'./home.css' })
export class Home { readonly products = PRODUCTS.slice(0,4); readonly subscribed = signal(false); }
