import { Component } from '@angular/core';
import { SidebarComponent } from '../../../shared/sidebar.component';
import { TypesService } from '../../../core/services/types.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';

@Component({
  standalone:true,
  selector:'app-types',
  imports:[SidebarComponent, MatDialogModule, MatButtonModule,CommonModule],
  template:`
<div class="toolbar"><div class="brand"><img src="assets/logo.jpg" height="28"><span>Admin</span></div></div>
<div style="display:flex">
  <app-sidebar></app-sidebar>
  <div class="content">
    <h2 style="color:var(--brand);margin-top:8px">Types de livres</h2>
    <ng-content></ng-content>
  </div>
</div>

  <div class="card">
    <div class="actions" style="justify-content:space-between">
      <span></span>
      <button mat-flat-button color="primary" (click)="open()">Nouveau type</button>
    </div>
    <table class="table" style="margin-top:12px">
      <thead><tr><th>Libellé</th><th></th></tr></thead>
      <tbody>
        <tr *ngFor="let t of items">
          <td>{{t.libelleType}}</td>
          <td class="actions"><button mat-stroked-button (click)="remove(t.idType)">Supprimer</button></td>
        </tr>
      </tbody>
    </table>
  </div>`
})
export class TypesComponent{
  items:any[]=[];
  constructor(private api:TypesService, private dialog:MatDialog){ this.load(); }
  load(){ this.api.list().subscribe(res=> this.items = res?.data ?? res); }
  open(){ this.dialog.open(TypeDialog, { width:'420px' }).afterClosed().subscribe(v=> v && this.load()); }
  remove(id:number){ this.api.remove(id).subscribe(()=> this.load()); }
}
@Component({
  standalone:true,
  selector:'type-dialog',
  imports:[ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template:`
  <h2>Nouveau type</h2>
  <form [formGroup]="form" (ngSubmit)="submit()" class="grid">
    <mat-form-field><mat-label>Libellé</mat-label><input matInput formControlName="libelleType"></mat-form-field>
    <div style="display:flex;justify-content:flex-end;gap:8px">
      <button mat-stroked-button type="button" (click)="close()">Annuler</button>
      <button mat-flat-button color="primary" [disabled]="form.invalid">Créer</button>
    </div>
  </form>`
})
export class TypeDialog{
  form = this.fb.group({ libelleType:['',Validators.required] });
  constructor(private fb:FormBuilder, private api:TypesService, private dialog:MatDialog){}
  close(){ this.dialog.closeAll(); }
  submit(){ if(this.form.invalid) return; this.api.create(this.form.value).subscribe(()=> this.dialog.closeAll()); }
}
