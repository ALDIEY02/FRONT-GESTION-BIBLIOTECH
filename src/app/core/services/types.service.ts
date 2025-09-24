import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TypesService {
  constructor(private http: HttpClient){}
  list(){ return this.http.get<any>(`${environment.api}/types`); }
  create(payload:any){ return this.http.post(`${environment.api}/types`, payload); }
  remove(id:number){ return this.http.delete(`${environment.api}/types/${id}`); }
}
