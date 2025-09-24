import { Component } from '@angular/core';
import { SidebarComponent } from '../../../shared/sidebar.component';
import { BorrowsService } from '../../../core/services/borrows.service';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  standalone:true,
  selector:'app-emprunts',
  imports:[SidebarComponent, MatButtonModule,CommonModule],
  template:`
<div class="toolbar"><div class="brand"><img src="assets/logo.jpg" height="28"><span>Admin</span></div></div>
<div style="display:flex">
  <app-sidebar></app-sidebar>
  <div class="content">
    <h2 style="color:var(--brand);margin-top:8px">Emprunts</h2>
    <ng-content></ng-content>
  </div>
</div>

  <div class="card">
    <table class="table">
      <thead><tr><th>Lecteur</th><th>Livre</th><th>Début</th><th>Fin prévue</th><th>Status</th><th></th></tr></thead>
      <tbody>
        <tr *ngFor="let e of items">
          <td>{{e.lecteur?.nom}} {{e.lecteur?.prenom}}</td>
          <td>{{e.livre?.titre}}</td>
          <td>{{e.dateDebut|date}}</td>
          <td>{{e.dateFinPrev|date}}</td>
          <td><span class="badge" [ngClass]="{'ok':e.status==='en_cours','warn':e.status==='retard','danger':e.status==='rendu'}">{{e.status}}</span></td>
          <td class="actions">
            <button mat-stroked-button (click)="close(e.id)" [disabled]="e.status==='rendu'">Clôturer</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>`
})
export class EmpruntsComponent{
  items:any[]=[];
  constructor(private api:BorrowsService){ this.load(); }
  load(){ this.api.list().subscribe(res=> this.items = res?.data ?? res); }
  close(id:number){ this.api.close(id).subscribe(()=> this.load()); }
}
