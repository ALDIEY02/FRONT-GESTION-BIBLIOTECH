import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Livre } from '../schemas/livre';
@Injectable({ providedIn: 'root' })
export class LivresService {
  private base = `${environment.api}/livres`;
  constructor(private http: HttpClient) {}
  list(){ return this.http.get<Livre[]>(this.base); }
 getAll() { return this.http.get<any>(this.base); }
  create(p: any) { return this.http.post<any>(this.base, p); }
  delete(id: number) { return this.http.delete(`${this.base}/${id}`); }  remove(id:number){ return this.http.delete(`${this.base}/${id}`); }
}
