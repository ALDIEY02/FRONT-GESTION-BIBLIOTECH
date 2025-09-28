import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LecteurComponentComponent } from './pages/lecteur-component/lecteur-component.component';
import { CatalogueComponentComponent } from './pages/catalogue-component/catalogue-component.component';


import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { MesAmpruntsComponentComponent } from './pages/mes-amprunts-component/mes-amprunts-component.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
const routes: Routes = [
  { path: '', component:LecteurComponentComponent },
  { path: 'emprunts', component: MesAmpruntsComponentComponent},
    { path: 'catalogue', component: CatalogueComponentComponent },
  

];

@NgModule({
  declarations: [LecteurComponentComponent,CatalogueComponentComponent,MesAmpruntsComponentComponent],
   imports: [CommonModule, ReactiveFormsModule, FormsModule, MatInputModule, MatButtonModule, MatIconModule, MatDialogModule, MatSelectModule, RouterModule.forChild(routes), MatSnackBarModule,   // ✅ fournit MatSnackBar
    MatDialogModule,  ]

})
export class LecteurModule { }
