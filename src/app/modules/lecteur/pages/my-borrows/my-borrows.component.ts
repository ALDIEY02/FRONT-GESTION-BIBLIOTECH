// src/app/modules/lecteur/pages/my-borrows/my-borrows.component.ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { HeaderComponent } from '../../../../shared/header.component';
import { BorrowsService } from '../../../../core/services/borrows.service';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-my-borrows',
  imports: [CommonModule, HeaderComponent, MatButtonModule],
  template: `
    <app-header></app-header>
    <div class="container">
      <h2 style="color:var(--brand)">Mes emprunts</h2>
      <div class="card">
        <table class="table">
          <thead>
            <tr>
              <th>Livre</th><th>Début</th><th>Fin prévue</th><th>Échéance</th><th>Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let e of items">
              <td>{{ e.livre?.titre }}</td>
              <td>{{ e.dateDebut | date }}</td>
              <td>{{ e.dateFinPrev | date }}</td>
              <td>
                <span class="badge" [ngClass]="deadlineClass(e)">{{ deadlineText(e) }}</span>
              </td>
              <td>{{ e.status }}</td>
              <td class="actions">
                <button mat-stroked-button (click)="close(e)" [disabled]="e.status === 'rendu'">Rendre</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class MyBorrowsComponent {
  items: any[] = [];
  constructor(private api: BorrowsService) { this.load(); }

  load() { this.api.my().subscribe(res => this.items = res?.data ?? res ?? []); }
  close(e: any) { this.api.close(e.id).subscribe(() => this.load()); }

  deadlineClass(e: any): string {
    const d = new Date(e.dateFinPrev).getTime() - Date.now();
    if (d < 0) return 'danger';
    if (d < 3 * 86400000) return 'warn';
    return 'ok';
  }

  deadlineText(e: any): string {
    const diff = Math.floor((new Date(e.dateFinPrev).getTime() - Date.now()) / 86400000);
    if (diff < 0) return `${-diff} j de retard`;
    if (diff === 0) return 'Aujourd\u2019hui'; // apostrophe typographique
    return `J-${diff}`;
  }
}
