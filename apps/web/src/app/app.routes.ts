import { Routes } from '@angular/router';

const loadSoon = () => import('./pages/soon/soon').then((module) => module.Soon);

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((module) => module.Home),
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((module) => module.About),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((module) => module.Contact),
  },
  { path: 'services', loadComponent: loadSoon },
  { path: 'work', loadComponent: loadSoon },
  { path: '**', redirectTo: '' },
];
