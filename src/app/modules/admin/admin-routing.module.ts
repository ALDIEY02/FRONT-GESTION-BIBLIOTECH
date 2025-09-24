import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionUsersComponent } from './pages/gestion-users/gestion-users.component';

const routes: Routes = [
  { path: '', redirectTo: 'gestion-users', pathMatch:'full' },
  { path: 'gestion-users', component: GestionUsersComponent },
];

@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class AdminRoutingModule {}
