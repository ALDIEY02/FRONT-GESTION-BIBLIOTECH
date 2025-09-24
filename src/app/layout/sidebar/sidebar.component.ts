import { Component } from '@angular/core';
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  links = [
    { label: 'Dashboard', path: '/admin', icon: 'dashboard' },
    { label: 'Utilisateurs', path: '/admin/users', icon: 'group' },
    { label: 'Livres', path: '/admin/livres', icon: 'menu_book' },
    { label: 'Auteurs', path: '/admin/auteurs', icon: 'edit' },
    { label: 'Emprunts', path: '/admin/emprunts', icon: 'assignment' },
    { label: 'Types', path: '/admin/types', icon: 'category' },
  ];
}
