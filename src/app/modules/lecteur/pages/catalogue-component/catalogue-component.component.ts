// src/app/modules/lecteur/pages/catalogue-component/catalogue-component.component.ts
import { Component, OnDestroy, OnInit, signal, computed } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { debounceTime, Subject, takeUntil } from 'rxjs';

import { LivresService } from 'src/app/data/services/livres.service';
import { TypeLivreService } from 'src/app/data/services/types.service';
import { EmpruntsService, EmpruntPayload } from 'src/app/data/services/emprunts.service';
import type { Livre } from 'src/app/data/schemas/livre';
import { environment } from 'src/environments/environment';
import { MatSnackBar } from '@angular/material/snack-bar';

// 👇 ajoute l’import de ton AuthService
import { AuthService } from 'src/app/data/services/auth/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { SuccessBorrowDialog } from 'src/app/shared/SuccessBorrowDialog.component';

type TypeLivre = { id: number; libelle: string };

@Component({
  selector: 'app-catalogue-component',
  templateUrl: './catalogue-component.component.html',
  styleUrls: ['./catalogue-component.component.css']
})
export class CatalogueComponentComponent implements OnInit, OnDestroy {
  loading = signal<boolean>(true);
  borrowing = signal<number | null>(null);
  errorMsg  = signal<string | null>(null);

  livres: Livre[] = [];
  types:  TypeLivre[] = [];

  page = 1;
  pageSize = 24;
  total = 0;

  selected: Livre | null = null;

  confirmOpen = signal<boolean>(false);
  confirmLivre: Livre | null = null;
  confirmStart = new Date();
  confirmReturn = this.addDays(this.confirmStart, 15);
  confirmRenewNote = 'Renouvelable une seule fois (+15 jours)';

  filters = this.fb.nonNullable.group({
    q: [''],
    typeId: <number | null>null,
    dispo: <boolean | null>null,
    sortBy: ['id'],
    order: this.fb.control<'asc' | 'desc'>('desc'),
  });

  totalPages = computed(() =>
    Math.max(1, Math.ceil((this.total || 0) / (this.pageSize || 1)))
  );

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private livresApi: LivresService,
    private typesApi: TypeLivreService,
    private empruntsApi: EmpruntsService,
    // 👇 on injecte l’auth
    private auth: AuthService,
      private dialog: MatDialog,         // ⬅️
    private snack: MatSnackBar  
  ) {}

  ngOnInit(): void {
    this.typesApi.getAll().subscribe((t) => (this.types = (t ?? []) as TypeLivre[]));
    this.load();

    this.filters.valueChanges
      .pipe(debounceTime(250), takeUntil(this.destroy$))
      .subscribe(() => { this.page = 1; this.load(); });
  }

  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }

  private addDays(d: Date, nb: number) { const c = new Date(d); c.setDate(c.getDate() + nb); return c; }
  private toYMD(d: Date) { const z = (n: number) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`; }

  imageUrl(b: Livre): string | null {
    const raw = (b as any).photoUrl || (b as any).image || (b as any).coverPath || (b as any).photo;
    if (!raw || typeof raw !== 'string') return null;
    if (raw.startsWith('http')) return raw;
    const path = raw.startsWith('/') ? raw : `/files/${raw}`;
    return `${environment.apiOrigin}${path}`;
  }

  greeting(): string { const h = new Date().getHours(); return h<12?'Bonjour':h<18?'Bon après-midi':'Bonsoir'; }

  openDetails(b: Livre) { this.selected = b; }
  closeDetails() { this.selected = null; }

  setOrder(dir: 'asc' | 'desc') { this.filters.patchValue({ order: dir }); }

  load() {
    this.loading.set(true); this.errorMsg.set(null);
    const f = this.filters.getRawValue();

    this.livresApi.getAll({
      q: f.q || undefined,
      typeId: f.typeId ?? undefined,
      dispo: f.dispo ?? undefined,
      sortBy: f.sortBy || 'id',
      order: f.order || 'desc',
    }).subscribe({
      next: (list) => {
        const arr = (list ?? []) as Livre[];
        this.total = arr.length;
        const start = (this.page - 1) * this.pageSize;
        this.livres = arr.slice(start, start + this.pageSize);
        this.loading.set(false);
      },
      error: (e) => { console.error(e); this.errorMsg.set('Impossible de charger le catalogue.'); this.loading.set(false); },
    });
  }

  goToPage(p: number) { if (p<1 || p>this.totalPages()) return; this.page = p; this.load(); }

  canBorrow(b: Livre): boolean { return !!b.disponible && (b.stock ?? 0) > 0; }

  openConfirm(b: Livre, $event?: MouseEvent) {
    $event?.stopPropagation();
    if (!this.canBorrow(b)) return;
    this.confirmLivre = b;
    this.confirmStart = new Date();
    this.confirmReturn = this.addDays(this.confirmStart, 15);
    this.confirmOpen.set(true);
  }
  closeConfirm() { this.confirmOpen.set(false); this.confirmLivre = null; }

  /** ✅ Envoi userId + livreId + dateDebut */
   confirmBorrow() {
    const b = this.confirmLivre;
    if (!b || b.id == null) return;

    const user = this.auth.user;
    if (!user?.id) {
      this.snack.open('Session expirée. Veuillez vous reconnecter.', 'Fermer', { duration: 4000 });
      return;
    }

    const payload: EmpruntPayload = {
      userId: user.id,
      livreId: b.id,
      dateDebut: this.toYMD(this.confirmStart),
    };

    this.borrowing.set(b.id);
    this.empruntsApi.create(payload).subscribe({
      next: () => {
        // MAJ UI locale
        b.stock = Math.max(0, (b.stock ?? 0) - 1);
        if ((b.stock ?? 0) === 0) b.disponible = false;

        this.borrowing.set(null);
        this.closeConfirm();
        this.selected = null;

        // ✅ Dialogue de confirmation moderne
        const ref = this.dialog.open(SuccessBorrowDialog, {
          data: {
            title: 'Emprunt enregistré',
            message: `« ${b.titre ?? 'Livre'} » vous est réservé jusqu’au ${this.toYMD(this.confirmReturn)}.`
          },
          panelClass: 'success-dialog'
        });

        // Quand le user ferme (ou auto-close), on laisse la page telle quelle (retour normal)
        ref.afterClosed().subscribe(() => {
          // Optionnel : recharger la page courante si tu veux refléter d’autres stocks côté backend
          // this.load();
        });
      },
      error: (e) => {
        console.error(e);
        this.borrowing.set(null);
        this.snack.open("Échec de l'emprunt. Réessayez.", 'Fermer', { duration: 4000 });
      },
    });
  }
  trackById = (i: number, b: { id?: number }) => b.id ?? i;
}
