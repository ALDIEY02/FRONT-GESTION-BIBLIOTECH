// src/app/data/services/emprunts.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

export type EmpruntPayload = {
  userId: number;
  livreId: number;
  dateDebut?: string;
};

export interface Emprunt {
  id: number;
  user: { id: number; login?: string; email?: string };
  livre: { id: number; titre: string; auteur?: { nom?: string; prenom?: string }; photoUrl?: string };
  dateDebut: string;              // yyyy-MM-dd
  dateRetourPrevue: string;       // yyyy-MM-dd
  dateRetourEffective?: string;   // yyyy-MM-dd | null
  renouvellements?: number;       // 0/1
}

@Injectable({ providedIn: 'root' })
export class EmpruntsService {
  private base = `${environment.api}/emprunts`;
  constructor(private http: HttpClient) {}

  list() { return this.http.get<Emprunt[]>(this.base); }
  create(payload: EmpruntPayload) { return this.http.post(this.base, payload); }
  close(id: number) { return this.http.post(`${this.base}/${id}/close`, {}); }
  getAll() { return this.http.get<any>(this.base); }
  delete(id: number) { return this.http.delete(`${this.base}/${id}`); }

  /** pratique si le back n’a pas d’endpoint /mine */
  listByUser(userId: number): Observable<Emprunt[]> {
    return this.list().pipe(map(list => (list ?? []).filter(e => e.user?.id === userId)));
  }
  
}
