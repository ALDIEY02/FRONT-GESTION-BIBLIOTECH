import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { User } from '../schemas/user';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private base = `${environment.api}/users`;
  constructor(private http: HttpClient) {}

  getAll(opts?: { page?: number; limit?: number; name?: string }): Observable<any> {
    let params = new HttpParams();
    if (opts?.page!=null) params = params.set('page', String(opts.page));
    if (opts?.limit!=null) params = params.set('limit', String(opts.limit));
    if (opts?.name) params = params.set('name', opts.name);
    return this.http.get(this.base, { params });
  }
  create(payload: any) { return this.http.post<User>(this.base, payload); }
  delete(id: number) { return this.http.delete(`${this.base}/${id}`); }
}
