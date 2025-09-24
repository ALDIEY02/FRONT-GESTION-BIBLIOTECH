import { Routes } from '@angular/router';
export const ADMIN_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./dashboard/dashboard.component').then(c=>c.DashboardComponent) },
  { path: 'users', loadComponent: () => import('./users/users.component').then(c=>c.UsersComponent) },
  { path: 'livres', loadComponent: () => import('./livres/livres.component').then(c=>c.LivresComponent) },
  { path: 'auteurs', loadComponent: () => import('./auteurs/auteurs.component').then(c=>c.AuteursComponent) },
  { path: 'types', loadComponent: () => import('./types/types.component').then(c=>c.TypesComponent) },
  { path: 'emprunts', loadComponent: () => import('./emprunts/emprunts.component').then(c=>c.EmpruntsComponent) }
];
