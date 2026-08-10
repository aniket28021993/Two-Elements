import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Catalog } from './pages/catalog/catalog';
import { Editorial } from './pages/editorial/editorial';

export const routes: Routes = [
  { path: '', component: Home, title: 'Two Elements | Earth + Water' },
  { path: 'shop', component: Catalog, data: { category: 'all', title: 'Shop All', intro: 'Thoughtful essentials for skin, home, and everyday ritual.' } },
  { path: 'body-care', component: Catalog, data: { category: 'body', title: 'Body Care', intro: 'Nourish, renew, and restore with naturally inspired body care.' } },
  { path: 'candles', component: Catalog, data: { category: 'candle', title: 'Scented Candles', intro: 'Hand-poured scents to transform the feeling of your space.' } },
  { path: 'gift-sets', component: Catalog, data: { category: 'gift', title: 'Thoughtful Gifting', intro: 'Meaningful gifts for every occasion, beautifully curated.' } },
  { path: 'ritual-sets', component: Catalog, data: { category: 'gift', title: 'Ritual Sets for Every Mood', intro: 'Complete self-care experiences inspired by Earth and Water.' } },
  { path: 'our-story', component: Editorial, data: { page: 'story' } },
  { path: 'ingredients', component: Editorial, data: { page: 'ingredients' } },
  { path: 'journal', component: Editorial, data: { page: 'journal' } },
  { path: '**', redirectTo: '' }
];
