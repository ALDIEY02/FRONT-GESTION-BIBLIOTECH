import { Component, Inject } from '@angular/core';
import { SidebarComponent } from '../../../shared/sidebar.component';
import { MatDialog, MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { UsersService } from '../../../core/services/users.service';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';

@Component({
  standalone:true,
  selector:'app-users',
  imports:[SidebarComponent, MatDialogModule, MatButtonModule,CommonModule],
  template:`
<div class="toolbar"><div class="brand"><img src="assets/logo.jpg" height="28"><span>Admin</span></div></div>
<div style="display:flex">
  <app-sidebar></app-sidebar>
  <div class="content">
    <h2 style="color:var(--brand);margin-top:8px">Utilisateurs</h2>
    <ng-content></ng-content>
  </div>
</div>

  <div class="card">
    <div class="actions" style="justify-content:space-between">
      <input placeholder="Rechercher..." class="search-input" (keyup)="search($event)">
      <button mat-flat-button color="primary" (click)="open()">Nouvel utilisateur</button>
    </div>
    <table class="table" style="margin-top:12px">
      <thead><tr><th>Nom</th><th>Email</th><th>Profil</th><th></th></tr></thead>
      <tbody>
        <tr *ngFor="let u of users">
          <td>{{u.prenom}} {{u.nom}}</td>
          <td>{{u.email}}</td>
          <td><span class="badge" [ngClass]="{'ok': u.profil?.role==='admin'}">{{u.profil?.role}}</span></td>
          <td class="actions"><button mat-stroked-button (click)="remove(u.id)">Supprimer</button></td>
        </tr>
      </tbody>
    </table>
  </div>`
})
export class UsersComponent {
  users:any[]=[];
  query='';
  constructor(private api:UsersService, private dialog:MatDialog){ this.load(); }
  load(){ this.api.getAll({limit:50, name:this.query}).subscribe(res=> this.users = res?.data ?? res ); }
  search(e: any){ this.query = e.target.value; this.load(); }
  open(){ this.dialog.open(UserDialog, { width:'520px' }).afterClosed().subscribe(v=> v && this.load()); }
  remove(id:number){ this.api.remove(id).subscribe(()=> this.load()); }
}

@Component({
  standalone:true,
  selector:'user-dialog',
  imports:[ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template:`
  <h2>Nouvel utilisateur</h2>
  <form [formGroup]="form" (ngSubmit)="submit()" class="grid cols-2">
    <mat-form-field><mat-label>Nom</mat-label><input matInput formControlName="nom"></mat-form-field>
    <mat-form-field><mat-label>Prénom</mat-label><input matInput formControlName="prenom"></mat-form-field>
    <mat-form-field><mat-label>Email</mat-label><input matInput type="email" formControlName="email"></mat-form-field>
    <mat-form-field><mat-label>Tél</mat-label><input matInput formControlName="numero"></mat-form-field>
    <mat-form-field><mat-label>Mot de passe</mat-label><input matInput formControlName="password"></mat-form-field>
    <mat-form-field><mat-label>Profil</mat-label><input matInput formControlName="profilNom" placeholder="admin / lecteur"></mat-form-field>
    <div style="grid-column:1/-1;display:flex;justify-content:flex-end;gap:8px">
      <button mat-stroked-button type="button" (click)="ref.close()">Annuler</button>
      <button mat-flat-button color="primary" [disabled]="form.invalid">Créer</button>
    </div>
  </form>`
})
export class UserDialog {
  form = this.fb.group({ nom:['',Validators.required], prenom:['',Validators.required], email:['',[Validators.required,Validators.email]], numero:[''], password:['',Validators.required], profilNom:['lecteur', Validators.required] });
  constructor(private fb:FormBuilder, private api:UsersService, public ref:MatDialogRef<UserDialog>){}
  submit(){ if(this.form.invalid) return; this.api.create(this.form.value).subscribe(()=> this.ref.close(true)); }
}
