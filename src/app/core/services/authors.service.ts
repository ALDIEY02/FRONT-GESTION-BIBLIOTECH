import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthorsService {
  constructor(private http: HttpClient){}
  list(){ return this.http.get<any>(`${environment.api}/auteurs`); }
  create(payload:any){ return this.http.post(`${environment.api}/auteurs`, payload); }
  remove(id:number){ return this.http.delete(`${environment.api}/auteurs/${id}`); }
}
