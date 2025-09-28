// src/app/modules/lecteur/pages/mes-amprunts-component/mes-amprunts-component.component.ts
import { Component, OnDestroy, OnInit, computed, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, Subject, takeUntil } from 'rxjs';
import { CommonModule } from '@angular/common';

import { EmpruntsService, Emprunt } from 'src/app/data/services/emprunts.service';
import { AuthService } from 'src/app/data/services/auth/auth.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-mes-amprunts-component',
  
  templateUrl: './mes-amprunts-component.component.html',
  styleUrls: ['./mes-amprunts-component.component.css']
})
export class MesAmpruntsComponentComponent implements OnInit, OnDestroy {

  // état UI
  loading = signal<boolean>(true);
  errorMsg = signal<string | null>(null);
  returningId = signal<number | null>(null);

  // données
  emprunts = signal<Emprunt[]>([]);

  // filtres simples
  filters = this.fb.nonNullable.group({
    q: [''],
    status: this.fb.control<'encours' | 'rendus'>('encours'),
    sortBy: this.fb.control<'retour' | 'debut' | 'titre'>('retour'),
    order: this.fb.control<'asc' | 'desc'>('asc')
  });

  // dérivés
  filtered = computed(() => {
    const q = (this.filters.value.q || '').toLowerCase().trim();
    const status = this.filters.value.status || 'encours';
    const sortBy = this.filters.value.sortBy || 'retour';
    const order = this.filters.value.order || 'asc';

    let arr = [...(this.emprunts() ?? [])];

    // statut
    arr = arr.filter(e => status === 'encours'
      ? !e.dateRetourEffective
      : !!e.dateRetourEffective);

    // recherche
    if (q) {
      arr = arr.filter(e => {
        const titre = e.livre?.titre?.toLowerCase() || '';
        const nom = e.livre?.auteur?.nom?.toLowerCase() || '';
        const prenom = e.livre?.auteur?.prenom?.toLowerCase() || '';
        return titre.includes(q) || nom.includes(q) || prenom.includes(q);
      });
    }

    // tri
    arr.sort((a, b) => {
      let va: string | number = '';
      let vb: string | number = '';
      if (sortBy === 'retour') { va = a.dateRetourPrevue; vb = b.dateRetourPrevue; }
      else if (sortBy === 'debut') { va = a.dateDebut; vb = b.dateDebut; }
      else { va = a.livre?.titre || ''; vb = b.livre?.titre || ''; }
      const cmp = String(va).localeCompare(String(vb));
      return order === 'asc' ? cmp : -cmp;
    });

    return arr;
  });

  // pagination très simple (client)
  page = signal<number>(1);
  pageSize = signal<number>(12);
  totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filtered().length / this.pageSize()))
  );
  pageSlice = computed(() => {
    const start = (this.page() - 1) * this.pageSize();
    return this.filtered().slice(start, start + this.pageSize());
  });

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private empruntsApi: EmpruntsService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.load();

    this.filters.valueChanges
      .pipe(debounceTime(200), takeUntil(this.destroy$))
      .subscribe(() => this.page.set(1));
  }

  ngOnDestroy(): void {
    this.destroy$.next(); this.destroy$.complete();
  }
daysLeftText(e: Emprunt): string {
    const v = this.daysLeft(e);
    if (v === null) return '—';
    return v >= 0 ? `${v} jours restants` : `Retard ${Math.abs(v)} j`;
  }

  // ====== data ======
  load() {
    const user = this.auth.user;
    if (!user?.id) {
      this.errorMsg.set('Utilisateur non connecté.');
      this.loading.set(false);
      return;
    }

    this.loading.set(true);
    this.errorMsg.set(null);

    this.empruntsApi.listByUser(user.id).subscribe({
      next: list => {
        this.emprunts.set(list ?? []);
        this.loading.set(false);
      },
      error: e => {
        console.error(e);
        this.errorMsg.set('Impossible de charger vos emprunts.');
        this.loading.set(false);
      }
    });
  }

  // ====== helpers ======
  private parseYMD(ymd: string): Date {
    // robustesse sur “yyyy-MM-dd”
    const [y, m, d] = (ymd || '').split('-').map(n => Number(n));
    const dt = new Date(y, (m || 1) - 1, d || 1);
    // fallback si invalid
    return isNaN(dt.getTime()) ? new Date(ymd) : dt;
  }

  
  isOverdue(e: Emprunt): boolean {
    if (!!e.dateRetourEffective) return false;
    const left = this.daysLeft(e);
    return left !== null && left < 0;
  }

  isSoon(e: Emprunt): boolean {
    if (this.isOverdue(e) || !!e.dateRetourEffective) return false;
    const left = this.daysLeft(e);
    return left !== null && left <= 3 && left >= 0;
  }

  statusLabel(e: Emprunt): string {
    if (e.dateRetourEffective) return 'Rendu';
    if (this.isOverdue(e)) return 'En retard';
    if (this.isSoon(e)) return `À rendre (J-${this.daysLeft(e)})`;
    return `J+${this.daysLeft(e)}`;
  }

  progressPercent(e: Emprunt): number {
    // jauge simple basée sur 15 jours
    const total = 15;
    const start = this.parseYMD(e.dateDebut);
    const today = new Date(); today.setHours(0,0,0,0);
    const elapsed = Math.min(total,
      Math.max(0, Math.round((today.getTime() - start.getTime()) / 86400000))
    );
    return Math.round((elapsed / total) * 100);
  }

  

  authorText(e: Emprunt): string {
    const a = e.livre?.auteur;
    if (!a) return '—';
    return [a.prenom, a.nom].filter(Boolean).join(' ') || '—';
  }

  // actions
  returnBook(e: Emprunt) {
    if (e.dateRetourEffective) return;
    if (!confirm(`Confirmer le retour de « ${e.livre?.titre} » ?`)) return;

    this.returningId.set(e.id);
    this.empruntsApi.close(e.id).subscribe({
      next: () => {
        // maj locale
        const updated = this.emprunts().map(x =>
          x.id === e.id ? { ...x, dateRetourEffective: new Date().toISOString().slice(0,10) } : x
        );
        this.emprunts.set(updated);
        this.returningId.set(null);
      },
      error: (err) => {
        console.error(err);
        this.returningId.set(null);
        alert('Échec de l’enregistrement du retour.');
      }
    });
  }

  gotoPage(p: number) {
    if (p < 1 || p > this.totalPages()) return;
    this.page.set(p);
  }











   private pick(obj: any, ...keys: string[]): any {
    for (const k of keys) if (obj && obj[k] != null) return obj[k];
    return null;
  }

  // dates
  startDate(e: Emprunt): string | null {
    return this.pick(e, 'dateDebut', 'date_debut', 'debtemprunt', 'debutemprunt');
  }
  dueDate(e: Emprunt): string | null {
    return this.pick(e, 'dateRetourPrevu', 'date_retour_prevu', 'dateretour');
  }
  returnedDate(e: Emprunt): string | null {
    return this.pick(e, 'dateRetourEffectif', 'date_retour_effectif', 'finemprunt');
  }

  // livre/auteur
  livre(e: Emprunt): any {
    return this.pick(e, 'livre', 'book');
  }
  titre(e: Emprunt): string {
    const l = this.livre(e) || {};
    return this.pick(l, 'titre', 'title') ?? '—';
    // auteur
  }
  auteurNomComplet(e: Emprunt): string {
    const l = this.livre(e) || {};
    const a = this.pick(l, 'auteur', 'author') || {};
    const prenom = this.pick(a, 'prenom', 'firstName') ?? '';
    const nom    = this.pick(a, 'nom', 'lastName') ?? '';
    const both = `${prenom} ${nom}`.trim();
    return both || '—';
  }

  // couverture
  coverUrl(e: Emprunt): string | null {
    const l = this.livre(e) || {};
    const raw = this.pick(l, 'photoUrl', 'coverPath', 'image', 'photo');
    if (!raw || typeof raw !== 'string') return null;
    if (raw.startsWith('http')) return raw;
    const path = raw.startsWith('/') ? raw : `/files/${raw}`;
    return `${environment.apiOrigin}${path}`;
  }

  statut(e: Emprunt): string {
    return (this.pick(e, 'statut', 'status') || 'ACTIF') as string;
  }

  renouvellements(e: Emprunt): number {
    return Number(this.pick(e, 'renouvellements', 'renewals') ?? 0);
  }

  /** jours restants/retard : J-x ou J+… (null si pas de date) */
  daysLeft(e: Emprunt): number | null {
    const due = this.dueDate(e);
    if (!due) return null;
    const end = new Date(due).getTime();
    const today = new Date();
    today.setHours(0,0,0,0);
    const diff = Math.floor((end - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  }

  badgeText(e: Emprunt): string {
    const d = this.daysLeft(e);
    if (d === null) return '—';
    return d >= 0 ? `J-${d}` : `J+${Math.abs(d)}`;
  }

  badgeClasses(e: Emprunt): string {
    const d = this.daysLeft(e);
    if (d === null) return 'bg-slate-200 text-slate-700';
    if (d < 0)      return 'bg-rose-100 text-rose-700';
    if (d <= 3)     return 'bg-amber-100 text-amber-700';
    return 'bg-emerald-100 text-emerald-700';
  }

  canClose(e: Emprunt): boolean {
    return !this.returnedDate(e);
  }

  close(e: Emprunt) {
    const id = this.pick(e, 'id');
    if (!id) return;
    this.empruntsApi.close(id).subscribe({
      next: () => {
        // rafraîchit la date retour effectif localement pour mise à jour instantanée
        (e as any).dateRetourEffectif = new Date().toISOString().slice(0,10);
      },
      error: () => alert('Échec de la clôture')
    });
  }
}
