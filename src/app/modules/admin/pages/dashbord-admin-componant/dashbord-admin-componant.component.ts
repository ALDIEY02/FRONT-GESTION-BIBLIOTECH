import { Component, computed, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminStatsService, Kpis, RecentEmprunt, TopLivre } from 'src/app/data/services/adminStats.service';

@Component({
  selector: 'app-dashbord-admin-componant',

  templateUrl: './dashbord-admin-componant.component.html',
  styleUrl: './dashbord-admin-componant.component.css'
})
export class DashbordAdminComponantComponent  implements OnInit{
loading = signal(true);
  error = signal<string | null>(null);

  // Données
  kpis    = signal<Kpis | undefined>(undefined);
  top     = signal<TopLivre[]>([]);
  recent  = signal<RecentEmprunt[]>([]);
  series  = signal<{ jours: string[]; emprunts: number[]; retours: number[] } | null>(null);
  heatmap = signal<number[][]>([]);

  // mini helpers
  tauxDispo = computed(() => {
    const k = this.kpis();
    if (!k || !k.livresTotal) return 0;
    return Math.round((k.livresDispo / k.livresTotal) * 100);
  });

  constructor(private api: AdminStatsService) {}

  ngOnInit(): void {
    Promise.allSettled([
      this.api.getKpis().toPromise(),
      this.api.getTopLivres(8).toPromise(),
      this.api.getRecentEmprunts(10).toPromise(),
      this.api.getTimeseries().toPromise(),
      this.api.getActivity().toPromise()
    ]).then(([kpis, top, rec, ts, heat]) => {
      if (kpis.status === 'fulfilled') this.kpis.set(kpis.value);
      if (top.status  === 'fulfilled') this.top.set(top.value ?? []);
      if (rec.status  === 'fulfilled') this.recent.set(rec.value ?? []);
      if (ts.status   === 'fulfilled') this.series.set(ts.value ?? null);
      if (heat.status === 'fulfilled') this.heatmap.set(heat.value ?? []);
      this.loading.set(false);
    }).catch(() => {
      this.error.set('Impossible de charger le tableau de bord.');
      this.loading.set(false);
    });
  }

  // === SVG sparkline simple ===
  sparkPath(values: number[], width = 240, height = 48, pad = 6): string {
    if (!values || values.length === 0) return '';
    const w = width - pad * 2;
    const h = height - pad * 2;
    const max = Math.max(...values, 1);
    const step = w / (values.length - 1 || 1);
    return values.map((v, i) => {
      const x = pad + i * step;
      const y = pad + (1 - (v / max)) * h;
      return `${i ? 'L' : 'M'}${x},${y}`;
    }).join(' ');
  }

  // heatmap interprétation (0..max -> opacité)
  heatOpacity(v: number, vmax: number): number {
    if (vmax <= 0) return 0;
    const t = v / vmax;
    return Math.max(0.12, Math.min(1, t)); // min opacité
  }

  fullName(u?: {nom?: string; prenom?: string; login?: string}) {
    if (!u) return '—';
    const nom = (u.prenom?.trim() || '') + ' ' + (u.nom?.trim() || '');
    return nom.trim() || (u.login ?? '—');
  }
}
