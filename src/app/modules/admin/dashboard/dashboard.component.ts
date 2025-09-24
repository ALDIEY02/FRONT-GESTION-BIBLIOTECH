import { Component } from '@angular/core';
import { SidebarComponent } from '../../../shared/sidebar.component';
import { CommonModule } from '@angular/common';
@Component({
  standalone:true,
  selector:'app-admin-dashboard',
  imports:[SidebarComponent,CommonModule],
  template: `
<div class="toolbar"><div class="brand"><img src="assets/logo.jpg" height="28"><span>Admin</span></div></div>
<div style="display:flex">
  <app-sidebar></app-sidebar>
  <div class="content">
    <h2 style="color:var(--brand);margin-top:8px">Dashboard</h2>
    <ng-content></ng-content>
  </div>
</div>
`
})
export class DashboardComponent {}
