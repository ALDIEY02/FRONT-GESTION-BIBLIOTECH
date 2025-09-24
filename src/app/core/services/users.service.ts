import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  constructor(private http: HttpClient){}
  getAll(opts: {page?:number, limit?:number, name?:string} = {}){
    let params = new HttpParams();
    if (opts.page!=null) params = params.set('page', opts.page);
    if (opts.limit!=null) params = params.set('limit', opts.limit);
    if (opts.name) params = params.set('name', opts.name);
    return this.http.get<any>(`${environment.api}/users`, { params });
  }
  create(payload: any){ return this.http.post(`${environment.api}/users`, payload); }
  remove(id:number){ return this.http.delete(`${environment.api}/users/${id}`); }
}
