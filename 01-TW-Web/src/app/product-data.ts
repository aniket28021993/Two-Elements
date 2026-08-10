export interface Product { name: string; note: string; price: number; image: string; category: 'body' | 'candle' | 'gift'; }

export const PRODUCTS: Product[] = [
  { name:'Earth Body Wash', note:'Cedarwood & Vetiver', price:29, category:'body', image:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85' },
  { name:'Water Body Lotion', note:'Sea Salt & Jasmine', price:32, category:'body', image:'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=700&q=85' },
  { name:'Earth Body Scrub', note:'Walnut & Cedarwood', price:34, category:'body', image:'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85' },
  { name:'Forest Glow Candle', note:'Moss & Amber', price:36, category:'candle', image:'https://images.unsplash.com/photo-1602874801006-e26d09d9383d?auto=format&fit=crop&w=700&q=85' },
  { name:'Night Calm Candle', note:'Lavender & Chamomile', price:36, category:'candle', image:'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85' },
  { name:'Complete Ritual Set', note:'Body, home & bath', price:89, category:'gift', image:'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=700&q=85' },
  { name:'Earth + Water Essentials', note:'Cleanse, hydrate & restore', price:79, category:'gift', image:'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85' },
  { name:'Home Sanctuary Set', note:'Scent, calm & atmosphere', price:69, category:'gift', image:'https://images.unsplash.com/photo-1602523961358-f9f03dd557db?auto=format&fit=crop&w=700&q=85' }
];
