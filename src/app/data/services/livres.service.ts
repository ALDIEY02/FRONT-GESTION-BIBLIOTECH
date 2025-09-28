// src/app/data/services/livres.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment as env } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Livre } from '../schemas/livre';

@Injectable({ providedIn: 'root' })
export class LivresService {
  private base = `${env.api}/livres`;
  constructor(private http: HttpClient) {}

  create(payload: any): Observable<Livre> { return this.http.post<Livre>(this.base, payload); }
  update(id: number, payload: any): Observable<Livre> { return this.http.put<Livre>(`${this.base}/${id}`, payload); }
  delete(id: number) { return this.http.delete(`${this.base}/${id}`); }
  // src/app/data/services/livres.service.ts
 getAll(params?: {
    q?: string; typeId?: number|null; dispo?: boolean|null;
    from?: string|null; to?: string|null; order?: 'asc'|'desc'; sortBy?: string;
  }): Observable<Livre[]> {
    let httpParams = new HttpParams();

    if (params?.q) httpParams = httpParams.set('q', params.q);
    if (params?.typeId != null) httpParams = httpParams.set('typeId', String(params.typeId));
    if (params?.dispo != null) httpParams = httpParams.set('dispo', String(params.dispo));
    if (params?.from) httpParams = httpParams.set('from', params.from);
    if (params?.to) httpParams = httpParams.set('to', params.to);

    httpParams = httpParams
      .set('order', (params?.order ?? 'desc'))
      .set('sortBy', (params?.sortBy ?? 'id'));

    return this.http.get<Livre[]>(this.base, { params: httpParams });
  }
 getAllLecteur(params: {
    q?: string; typeId?: number; dispo?: boolean;
    sortBy?: string; order?: 'asc'|'desc';
  }) {
    let p = new HttpParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') p = p.set(k, String(v));
    });
    return this.http.get<any[]>(`${this.base}/livres`, { params: p });
  }
}
