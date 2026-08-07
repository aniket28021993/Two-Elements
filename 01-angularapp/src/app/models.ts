export interface Product { id: string; slug: string; name: string; category: string; price: number; imageUrl: string; description: string; }
export interface CartLine extends Product { quantity: number; }
export type Page = 'home' | 'shop' | 'login' | 'cart' | 'checkout';
