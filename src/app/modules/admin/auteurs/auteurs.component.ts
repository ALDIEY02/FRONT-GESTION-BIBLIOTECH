import { Component } from '@angular/core';
import { SidebarComponent } from '../../../shared/sidebar.component';
import { AuthorsService } from '../../../core/services/authors.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';

@Component({
  standalone:true,
  selector:'app-auteurs',
  imports:[SidebarComponent, MatDialogModule, MatButtonModule,CommonModule],
  template:`
<div class="toolbar"><div class="brand"><img src="assets/logo.jpg" height="28"><span>Admin</span></div></div>
<div style="display:flex">
  <app-sidebar></app-sidebar>
  <div class="content">
    <h2 style="color:var(--brand);margin-top:8px">Auteurs</h2>
    <ng-content></ng-content>
  </div>
</div>

  <div class="card">
    <div class="actions" style="justify-content:space-between">
      <span></span>
      <button mat-flat-button color="primary" (click)="open()">Nouvel auteur</button>
    </div>
    <table class="table" style="margin-top:12px">
      <thead><tr><th>Nom</th><th>Biographie</th><th></th></tr></thead>
      <tbody>
        <tr *ngFor="let a of auteurs">
          <td>{{a.nom}}</td>
          <td>{{a.biographie}}</td>
          <td class="actions"><button mat-stroked-button (click)="remove(a.id)">Supprimer</button></td>
        </tr>
      </tbody>
    </table>
  </div>`
})
export class AuteursComponent{
  auteurs:any[]=[];
  constructor(private api:AuthorsService, private dialog:MatDialog){ this.load(); }
  load(){ this.api.list().subscribe(res=> this.auteurs = res?.data ?? res); }
  open(){ this.dialog.open(AuteurDialog, { width:'520px' }).afterClosed().subscribe(v=> v && this.load()); }
  remove(id:number){ this.api.remove(id).subscribe(()=> this.load()); }
}
@Component({
  standalone:true,
  selector:'auteur-dialog',
  imports:[ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template:`
  <h2>Nouvel auteur</h2>
  <form [formGroup]="form" (ngSubmit)="submit()" class="grid">
    <mat-form-field><mat-label>Nom</mat-label><input matInput formControlName="nom"></mat-form-field>
    <mat-form-field><mat-label>Biographie</mat-label><textarea matInput rows="4" formControlName="biographie"></textarea></mat-form-field>
    <div style="display:flex;justify-content:flex-end;gap:8px">
      <button mat-stroked-button type="button" (click)="close()">Annuler</button>
      <button mat-flat-button color="primary" [disabled]="form.invalid">Créer</button>
    </div>
  </form>`
})
export class AuteurDialog{
  form = this.fb.group({ nom:['',Validators.required], biographie:[''] });
  constructor(private fb:FormBuilder, private api:AuthorsService, private dialog:MatDialog){}
  close(){ this.dialog.closeAll(); }
  submit(){ if(this.form.invalid) return; this.api.create(this.form.value).subscribe(()=> this.dialog.closeAll()); }
}
