// src/app/data/services/type-livre.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment as env } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { TypeLivre } from '../schemas/typeLivre';

@Injectable({ providedIn: 'root' })
export class TypeLivreService {
  private base = `${env.api}/typelivres`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<TypeLivre[]> {
    return this.http.get<TypeLivre[]>(this.base);
  }

  getById(id: number): Observable<TypeLivre> {
    return this.http.get<TypeLivre>(`${this.base}/${id}`);
  }

  getByLibelle(libelle: string): Observable<TypeLivre> {
    return this.http.get<TypeLivre>(`${this.base}/libelle/${encodeURIComponent(libelle)}`);
  }

  create(payload: Partial<TypeLivre>): Observable<TypeLivre> {
    return this.http.post<TypeLivre>(this.base, payload);
  }

  update(id: number, payload: Partial<TypeLivre>): Observable<TypeLivre> {
    return this.http.put<TypeLivre>(`${this.base}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
