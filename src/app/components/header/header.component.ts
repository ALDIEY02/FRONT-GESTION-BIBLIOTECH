// header.component.ts
import { Component, EventEmitter, Output } from '@angular/core';
import {
  faBell, faComment, faIndent, faMoon, faSearch, faUser, faGear, faSignOut, faBars
} from '@fortawesome/free-solid-svg-icons';
import { AuthService } from 'src/app/data/services/auth/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() toggleMobileSidebar = new EventEmitter<void>();
  @Output() toggleDarkMode = new EventEmitter<void>();

  openMenu = false;
  icon = { faBell, faComment, faIndent, faMoon, faSearch, faUser, faGear, faSignOut, faBars };

  constructor(public authService: AuthService) {}
}
