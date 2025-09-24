import { Component } from '@angular/core';
import { SidebarComponent } from '../../../shared/sidebar.component';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BooksService } from '../../../core/services/books.service';
import { CommonModule } from '@angular/common';

@Component({
  standalone:true,
  selector:'app-livres',
  imports:[SidebarComponent, MatDialogModule, MatButtonModule,CommonModule],
  template:`<div class="toolbar"><div class="brand"><img src="assets/logo.jpg" height="28"><span>Admin</span></div></div>
  <div style="display:flex">
    <app-sidebar></app-sidebar>
    <div class="content">
      <h2 style="color:var(--brand)">Livres</h2>
      <div class="card">
        <div class="actions" style="justify-content:space-between">
          <input placeholder="Rechercher..." class="search-input" (keyup)="search($event)">
          <button mat-flat-button color="primary" (click)="open()">Nouveau livre</button>
        </div>
        <table class="table" style="margin-top:12px">
          <thead><tr><th>Titre</th><th>Genre</th><th>Date</th><th>Stock</th><th>Dispo</th><th></th></tr></thead>
          <tbody>
            <tr *ngFor="let l of livres">
              <td>{{l.titre}}</td><td>{{l.genre}}</td><td>{{l.datePublication|date}}</td>
              <td>{{l.nombre}}</td><td><span class="badge" [ngClass]="l.disponible?'ok':'danger'">{{l.disponible?'Oui':'Non'}}</span></td>
              <td class="actions"><button mat-stroked-button (click)="remove(l.id)">Supprimer</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>`
})
export class LivresComponent{
  livres:any[]=[]; q='';
  constructor(private api:BooksService, private dialog:MatDialog){ this.load(); }
  load(){ this.api.list(this.q).subscribe(res=> this.livres = res?.data ?? res); }
  search(e:any){ this.q = e.target.value; this.load(); }
  open(){ this.dialog.open(LivreDialog, { width:'520px' }).afterClosed().subscribe(v=> v && this.load()); }
  remove(id:number){ this.api.remove(id).subscribe(()=> this.load()); }
}

@Component({
  standalone:true,
  selector:'livre-dialog',
  imports:[ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template:`
  <h2>Nouveau livre</h2>
  <form [formGroup]="form" (ngSubmit)="submit()" class="grid cols-2">
    <mat-form-field><mat-label>Titre</mat-label><input matInput formControlName="titre"></mat-form-field>
    <mat-form-field><mat-label>Genre</mat-label><input matInput formControlName="genre"></mat-form-field>
    <mat-form-field><mat-label>Date publication</mat-label><input matInput type="date" formControlName="datePublication"></mat-form-field>
    <mat-form-field><mat-label>Stock</mat-label><input matInput type="number" formControlName="nombre"></mat-form-field>
    <mat-form-field style="grid-column:1/-1"><mat-label>Photo (URL)</mat-label><input matInput formControlName="photo"></mat-form-field>
    <div style="grid-column:1/-1;display:flex;justify-content:flex-end;gap:8px">
      <button mat-stroked-button type="button" (click)="close()">Annuler</button>
      <button mat-flat-button color="primary" [disabled]="form.invalid">Créer</button>
    </div>
  </form>`
})
export class LivreDialog{
  form = this.fb.group({ titre:['',Validators.required], genre:['',Validators.required], datePublication:['',Validators.required], nombre:[1,Validators.required], disponible:[true], photo:[''] });
  constructor(private fb:FormBuilder, private api:BooksService, private dialog:MatDialog){}
  close(){ this.dialog.closeAll(); }
  submit(){ if(this.form.invalid) return; this.api.create(this.form.value).subscribe(()=> this.dialog.closeAll()); }
}
