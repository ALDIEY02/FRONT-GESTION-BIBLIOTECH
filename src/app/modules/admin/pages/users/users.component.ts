import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { UsersService } from '../../../../data/services/users.service';
import { AddUserDialogComponent } from './add-user.dialog';

@Component({ selector:'app-users', templateUrl:'./users.component.html' })
export class UsersComponent implements OnInit {
  rows:any[]=[]; loading=false; search='';
  page=0; limit=10; total=0;
  constructor(private api:UsersService, private dialog: MatDialog){}
  ngOnInit(){ this.load(); }
  load(){
    this.loading=true;
    this.api.getAll({page:this.page, limit:this.limit, name:this.search}).subscribe((res:any)=>{
      if (Array.isArray(res)) { this.rows=res; this.total=res.length; }
      else { this.rows=res.data??[]; this.total=res.pagination?.total??this.rows.length; }
      this.loading=false;
    }, _=> this.loading=false);
  }
  openCreate(){ this.dialog.open(AddUserDialogComponent).afterClosed().subscribe(ok=> ok && this.load()); }
  del(id:number){ if(!confirm('Supprimer cet utilisateur ?')) return; this.api.delete(id).subscribe(()=>this.load()); }
}
