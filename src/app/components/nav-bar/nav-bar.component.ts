// nav-bar.component.ts (ajoute @Input & Output)
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { AuthService } from 'src/app/data/services/auth/auth.service';
import {
  faHome, faBook, faUser, faUsers, faCalendarCheck, faSignOut, faSearch, faBell
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
})
export class NavBarComponent implements OnInit {
  @Input() collapsed = false;
  @Output() closeMobile = new EventEmitter<void>();

  links: { label: string; path: string; icon: any }[] = [];
  icons = { faHome, faBook, faUser, faUsers, faCalendarCheck, faSignOut, faSearch, faBell };

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
// src/app/components/nav-bar/nav-bar.component.ts
// ...
const role = (this.authService.user?.profil?.role ?? 'lecteur') as 'admin' | 'lecteur';

    const roleBasedLinks = {
      admin: [
        { label: 'Dashboard', path: '/admin', icon: faHome },
        { label: 'Livres', path: '/admin/livres', icon: faBook },
        { label: 'Auteurs', path: '/admin/auteurs', icon: faUser },
                { label: 'Types', path: '/admin/types', icon: faBook },

        { label: 'Utilisateurs', path: '/admin/users', icon: faUsers },
        { label: 'Emprunts', path: '/admin/emprunts', icon: faCalendarCheck },
        { label: 'Notifications', path: '/admin/notifications', icon: faBell },
      ],
      lecteur: [
        { label: 'Accueil', path: '/lecteur', icon: faHome },
        { label: 'Catalogue', path: '/lecteur/catalogue', icon: faSearch },
        { label: 'Mes emprunts', path: '/lecteur/emprunts', icon: faCalendarCheck },
      ],
    };

    if (role && roleBasedLinks[role]) {
      this.links = [
        ...roleBasedLinks[role],
        { label: 'Déconnexion', path: '/auth/login', icon: faSignOut },
      ];
    }
  }
}
