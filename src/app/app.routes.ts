import { Routes } from '@angular/router';

const soon = () => import('./pages/soon').then(m => m.Soon);

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home').then(m => m.Home) },
  { path: 'services', loadComponent: soon },
  { path: 'work', loadComponent: soon },
  { path: 'about', loadComponent: soon },
  { path: 'contact', loadComponent: soon },
  { path: '**', redirectTo: '' },
];
