import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-dashboard-layout',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.css']
})
export class DashboardLayoutComponent {
collapsed = false;
  mobileOpen = false;
  isMobile = false;

  ngOnInit() { this.onResize(); }

  @HostListener('window:resize') onResize() {
    this.isMobile = window.innerWidth < 768;
    if (!this.isMobile) this.mobileOpen = false;
  }

  toggleSidebar() { this.collapsed = !this.collapsed; }
  toggleDark() {
    const html = document.documentElement;
    html.classList.toggle('dark');
    localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
  }
}
