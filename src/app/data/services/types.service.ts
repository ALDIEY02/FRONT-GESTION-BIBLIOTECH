import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { TypeLivre } from '../schemas/type-livre';
@Injectable({ providedIn: 'root' })
export class TypesService {
  private base = `${environment.api}/types`;
  constructor(private http: HttpClient) {}
  list(){ return this.http.get<TypeLivre[]>(this.base); }
 getAll() { return this.http.get<any>(this.base); }
  create(p: any) { return this.http.post<any>(this.base, p); }
  delete(id: number) { return this.http.delete(`${this.base}/${id}`); }
    remove(id:number){ return this.http.delete(`${this.base}/${id}`); }
}
