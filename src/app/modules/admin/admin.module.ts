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
import { AddUserDialogComponent } from './pages/users/add-user.dialog';
import { LivresComponent } from './pages/livres/livres.component';
import { AuteursComponent } from './pages/auteurs/auteurs.component';
import { EmpruntsComponent } from './pages/emprunts/emprunts.component';
import { TypesComponent } from './pages/types/types.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'users', component: UsersComponent },
  { path: 'livres', component: LivresComponent },
  { path: 'auteurs', component: AuteursComponent },
  { path: 'emprunts', component: EmpruntsComponent },
  { path: 'types', component: TypesComponent },
];

@NgModule({
  declarations: [
    DashboardComponent, UsersComponent, AddUserDialogComponent,
    LivresComponent, AuteursComponent, EmpruntsComponent, TypesComponent
  ],
  imports: [CommonModule, ReactiveFormsModule, FormsModule, MatInputModule, MatButtonModule, MatIconModule, MatDialogModule, MatSelectModule, RouterModule.forChild(routes)]
})
export class AdminModule {}
