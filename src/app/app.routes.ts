import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'prefix' },
  { path: 'home', loadComponent: () => import('./home/home').then((c) => c.Home), title: 'home page' },
  { path: 'about', loadComponent: () => import('./about/about').then((c) => c.About), title: 'about page' },
  { path: 'portfolio', loadComponent: () => import('./portfolio/portfolio').then((c) => c.Portfolio), title: 'portfolio page' },
  { path: 'contact', loadComponent: () => import('./contact/contact').then((c) => c.Contact), title: 'contact page' }
];
