import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { UsersService } from 'src/app/data/services/users.service';
import { User } from 'src/app/data/schemas/user';
import { ToastrService } from 'ngx-toastr';
import { AddUserDialog } from './add-user.dialog';

@Component({
  selector: 'app-gestion-users',
  templateUrl: './gestion-users.component.html',
  styleUrls: ['./gestion-users.component.css']
})
export class GestionUsersComponent implements OnInit {
  items: User[] = [];
  search = '';
  page = 0;
  limit = 5;
  total = 0;
  loading = false;

  constructor(private api: UsersService, private dialog: MatDialog, private toast: ToastrService){}

  ngOnInit(): void { this.load(); }

  load(page: number = 0){
    this.loading = true;
    this.api.getAll({ page, limit: this.limit, name: this.search }).subscribe({
      next: (res) => {
        this.items = res.data ?? res; // support both raw list and paginated
        this.page = res.pagination?.currentPage ?? 0;
        this.total = res.pagination?.total ?? (res.data?.length ?? 0);
        this.loading = false;
      },
      error: () => { this.loading = false; this.toast.error('Erreur de chargement'); }
    });
  }

  openAdd(){
    const ref = this.dialog.open(AddUserDialog, { width:'520px', disableClose: true });
    ref.afterClosed().subscribe(ok => { if (ok) this.load(this.page); });
  }

  delete(u: User){
    if (!confirm(`Supprimer ${u.nom} ${u.prenom} ?`)) return;
    this.api.delete(u.id).subscribe({
      next: () => { this.toast.success('Supprimé'); this.load(this.page); },
      error: () => this.toast.error('Suppression impossible')
    });
  }

  searchEnter(e: KeyboardEvent){ if (e.key === 'Enter') this.load(0); }
}
