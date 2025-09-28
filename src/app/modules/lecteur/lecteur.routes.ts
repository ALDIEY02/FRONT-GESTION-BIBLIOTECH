import { Routes } from '@angular/router';
export const LECTEUR_ROUTES: Routes = [
  { path: 'catalogue', loadComponent: () => import('./pages/catalogue-component/catalogue-component.component').then(c=>c.CatalogueComponentComponent) },
  { path: 'mes-emprunts', loadComponent: () => import('./pages/mes-amprunts-component/mes-amprunts-component.component').then(c=>c.MesAmpruntsComponentComponent) },
  { path: '', pathMatch: 'full', redirectTo: 'catalogue' }
];
