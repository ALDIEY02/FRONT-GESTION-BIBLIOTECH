import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';

import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { UsersComponent } from './pages/users/users.component';
import { LivresComponent } from './pages/livres/livres.component';
import { AuteursComponent } from './pages/auteurs/auteurs.component';
import { EmpruntsComponent } from './pages/emprunts/emprunts.component';
import { TypeLivresComponent } from './pages/types/types.component';
import { GestionUsersComponent } from './pages/gestion-users/gestion-users.component';
import { AddUserDialog } from './pages/gestion-users/add-user.dialog';
import { DashbordAdminComponantComponent } from './pages/dashbord-admin-componant/dashbord-admin-componant.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'users', component: UsersComponent },
  { path: 'livres', component: LivresComponent },
  { path: 'auteurs', component: AuteursComponent },
  { path: 'emprunts', component: EmpruntsComponent },
  { path: 'types', component: TypeLivresComponent  },
];

@NgModule({
  declarations: [
    DashboardComponent, UsersComponent,
    LivresComponent, AuteursComponent, EmpruntsComponent, TypeLivresComponent ,GestionUsersComponent,AddUserDialog,DashbordAdminComponantComponent
  ],
  imports: [CommonModule, ReactiveFormsModule, FormsModule, MatInputModule, MatButtonModule, MatIconModule, MatDialogModule, MatSelectModule, RouterModule.forChild(routes),]
})
export class AdminModule {}
