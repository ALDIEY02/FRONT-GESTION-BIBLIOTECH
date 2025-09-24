import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  template: `
  <div class="sidebar">
    <a routerLink="/admin" routerLinkActive="active"><mat-icon>dashboard</mat-icon> Dashboard</a>
    <a routerLink="/admin/users" routerLinkActive="active"><mat-icon>group</mat-icon> Utilisateurs</a>
    <a routerLink="/admin/livres" routerLinkActive="active"><mat-icon>menu_book</mat-icon> Livres</a>
    <a routerLink="/admin/auteurs" routerLinkActive="active"><mat-icon>person</mat-icon> Auteurs</a>
    <a routerLink="/admin/types" routerLinkActive="active"><mat-icon>category</mat-icon> Types</a>
    <a routerLink="/admin/emprunts" routerLinkActive="active"><mat-icon>history</mat-icon> Emprunts</a>
  </div>`
})
export class SidebarComponent {}
