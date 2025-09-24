import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Emprunt } from '../schemas/emprunt';
@Injectable({ providedIn: 'root' })
export class EmpruntsService {
  private base = `${environment.api}/emprunts`;
  constructor(private http: HttpClient) {}
  list(){ return this.http.get<Emprunt[]>(this.base); }
  create(p: Emprunt){ return this.http.post<Emprunt>(this.base, p); }
  close(id:number){ return this.http.post(`${this.base}/${id}/close`, {}); }
   getAll() { return this.http.get<any>(this.base); }
  delete(id: number) { return this.http.delete(`${this.base}/${id}`); }
}
