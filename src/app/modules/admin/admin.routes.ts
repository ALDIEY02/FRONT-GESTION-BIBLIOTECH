import { Routes } from '@angular/router';
export const ADMIN_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./pages/dashbord-admin-componant/dashbord-admin-componant.component').then(c=>c.DashbordAdminComponantComponent) },
  { path: 'users', loadComponent: () => import('./users/users.component').then(c=>c.UsersComponent) },
  { path: 'livres', loadComponent: () => import('./livres/livres.component').then(c=>c.LivresComponent) },
  { path: 'auteurs', loadComponent: () => import('../admin/pages/auteurs/auteurs.component').then(c=>c.AuteursComponent) },
  { path: 'types', loadComponent: () => import('./pages/types/types.component').then(c=>c.TypeLivresComponent) },
  { path: 'emprunts', loadComponent: () => import('./emprunts/emprunts.component').then(c=>c.EmpruntsComponent) }
];
