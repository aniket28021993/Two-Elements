export interface Product { name: string; note: string; price: number; image: string; category: 'body' | 'candle' | 'gift'; }

export const PRODUCTS: Product[] = [
  { name:'Earth Body Wash', note:'Cedarwood & Vetiver', price:29, category:'body', image:'/images/product-dark.svg' },
  { name:'Water Body Lotion', note:'Sea Salt & Jasmine', price:32, category:'body', image:'/images/product-light.svg' },
  { name:'Earth Body Scrub', note:'Walnut & Cedarwood', price:34, category:'body', image:'/images/product-dark.svg' },
  { name:'Forest Glow Candle', note:'Moss & Amber', price:36, category:'candle', image:'/images/ritual-dark.svg' },
  { name:'Night Calm Candle', note:'Lavender & Chamomile', price:36, category:'candle', image:'/images/ritual-dark.svg' },
  { name:'Complete Ritual Set', note:'Body, home & bath', price:89, category:'gift', image:'/images/hero-products.svg' },
  { name:'Earth + Water Essentials', note:'Cleanse, hydrate & restore', price:79, category:'gift', image:'/images/hero-products.svg' },
  { name:'Home Sanctuary Set', note:'Scent, calm & atmosphere', price:69, category:'gift', image:'/images/ritual-light.svg' }
];
