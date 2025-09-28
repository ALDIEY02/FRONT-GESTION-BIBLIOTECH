// src/app/data/services/admin-stats.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

export type Kpis = {
  livresTotal: number;
  livresDispo: number;
  livresEmpruntes: number;
  utilisateurs: number;
  retards: number;
};

export type TopLivre = {
  id: number;
  titre: string;
  auteur?: { nom?: string; prenom?: string };
  emprunts: number;
  photoUrl?: string;
};

export type RecentEmprunt = {
  id: number;
  dateDebut: string;
  dateRetourPrevu: string;
  utilisateur: { id: number; login?: string; nom?: string; prenom?: string };
  livre: { id: number; titre: string };
  statut: 'ACTIF'|'CLOTURE'|'RETARD';
};

@Injectable({ providedIn: 'root' })
export class AdminStatsService {
  private base = `${environment.api}/admin`;

  constructor(private http: HttpClient) {}

  getKpis() {
    // ➜ adapte si ton back expose un autre endpoint
    return this.http.get<Kpis>(`${this.base}/metrics`);
  }

  getTopLivres(limit = 8) {
    return this.http.get<TopLivre[]>(`${this.base}/top-livres?limit=${limit}`);
  }

  getRecentEmprunts(limit = 10) {
    return this.http.get<RecentEmprunt[]>(`${this.base}/recent-emprunts?limit=${limit}`);
  }

  // courbes sur 30j (retourne tableau de nombres, 30 points)
  getTimeseries() {
    return this.http.get<{ jours: string[]; emprunts: number[]; retours: number[] }>(`${this.base}/timeseries`);
  }

  // heatmap activité (7x24 ou 7xN) ; ici simplifié sur 7 jours × 6 tranches
  getActivity() {
    return this.http.get<number[][]>(`${this.base}/activity`);
  }
}
