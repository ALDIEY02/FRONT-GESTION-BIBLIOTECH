import { Routes } from '@angular/router';
export const LECTEUR_ROUTES: Routes = [
  { path: 'catalogue', loadComponent: () => import('./pages/catalogue/catalogue.component').then(c=>c.CatalogueComponent) },
  { path: 'mes-emprunts', loadComponent: () => import('./pages/my-borrows/my-borrows.component').then(c=>c.MyBorrowsComponent) },
  { path: '', pathMatch: 'full', redirectTo: 'catalogue' }
];
