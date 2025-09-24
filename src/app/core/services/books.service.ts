import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BooksService {
  constructor(private http: HttpClient){}
  list(q?:string){ 
    const params = q ? new HttpParams().set('q', q) : undefined;
    return this.http.get<any>(`${environment.api}/livres`, { params });
  }
  create(payload:any){ return this.http.post(`${environment.api}/livres`, payload); }
  remove(id:number){ return this.http.delete(`${environment.api}/livres/${id}`); }
}
