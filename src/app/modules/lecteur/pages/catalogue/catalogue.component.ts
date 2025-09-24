import { Component } from '@angular/core';
import { HeaderComponent } from '../../../../shared/header.component';
import { BooksService } from '../../../../core/services/books.service';
import { BorrowsService } from '../../../../core/services/borrows.service';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  standalone:true,
  selector:'app-catalogue',
  imports:[HeaderComponent, MatButtonModule,CommonModule],
  template:`
  <app-header></app-header>
  <div class="container">
    <div class="card">
      <div class="actions" style="justify-content:space-between">
        <input class="search-input" placeholder="Rechercher un livre..." (keyup)="search($event)">
        <div></div>
      </div>
      <div class="grid cols-3" style="margin-top:12px">
        <div class="card" *ngFor="let l of livres">
          <img [src]="l.photo||'https://picsum.photos/seed/'+l.id+'/600/300'" style="width:100%;border-radius:10px;margin-bottom:8px">
          <div style="font-weight:700">{{l.titre}}</div>
          <div style="color:#64748b;margin-bottom:8px">{{l.genre}} • {{l.datePublication|date}}</div>
          <div class="actions">
            <span class="badge" [ngClass]="l.disponible?'ok':'danger'">{{l.disponible?'Disponible':'Indisponible'}}</span>
            <span style="flex:1"></span>
            <button mat-flat-button color="primary" (click)="borrow(l)" [disabled]="!l.disponible">Emprunter</button>
          </div>
        </div>
      </div>
    </div>
  </div>`
})
export class CatalogueComponent{
  livres:any[]=[]; q='';
  constructor(private books:BooksService, private borrows:BorrowsService){ this.load(); }
  load(){ this.books.list(this.q).subscribe(res=> this.livres = res?.data ?? res); }
  search(e:any){ this.q = e.target.value; this.load(); }
  borrow(l:any){
    const now = new Date(); const end = new Date(); end.setDate(now.getDate()+14);
    this.borrows.create({ livreId: l.id, dateDebut: now.toISOString(), dateFinPrev: end.toISOString() }).subscribe(()=> this.load());
  }
}
