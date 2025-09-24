import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BorrowsService {
  constructor(private http: HttpClient){}
  list(){ return this.http.get<any>(`${environment.api}/emprunts`); }
  create(payload:any){ return this.http.post(`${environment.api}/emprunts`, payload); }
  close(id:number){ return this.http.post(`${environment.api}/emprunts/${id}/close`, {}); }
  my(){ return this.http.get<any>(`${environment.api}/lecteur/emprunts`); }
}
