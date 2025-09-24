import { Component, Input } from '@angular/core';
import { AuthService } from '../core/services/auth.service';
@Component({
  selector: 'app-header',
  standalone: true,
  template: `
  <div class="toolbar">
    <div class="brand">
      <img src="assets/logo.jpg" height="28" alt="logo">
      <span>Bibliothèque</span>
    </div>
    <div class="header-cta">
      <a class="link" routerLink="/lecteur/catalogue">Catalogue</a>
      <a class="link" routerLink="/lecteur/mes-emprunts">Mes emprunts</a>
      <button mat-stroked-button color="primary" (click)="logout()">Déconnexion</button>
    </div>
  </div>`,
  imports: []
})
export class HeaderComponent{
  constructor(private auth: AuthService){}
  logout(){ this.auth.logout(); location.href='/auth/login'; }
}
