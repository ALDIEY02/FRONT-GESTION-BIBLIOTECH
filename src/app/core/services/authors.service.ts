import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment as env } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Auteur } from 'src/app/data/schemas/auteur';

@Injectable({ providedIn: 'root' })
export class AuteursService {
  private base = `${env.api}/auteurs`;

  constructor(private http: HttpClient) {}

  list(): Observable<Auteur[]> {
    return this.http.get<Auteur[]>(this.base);
  }

  create(payload: Auteur): Observable<Auteur> {
    return this.http.post<Auteur>(this.base, payload);
  }

  update(id: number, payload: Partial<Auteur>): Observable<Auteur> {
    return this.http.put<Auteur>(`${this.base}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
