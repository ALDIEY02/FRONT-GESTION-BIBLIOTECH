import { Component, OnInit, TrackByFunction } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { LivresService } from 'src/app/data/services/livres.service';
import { UploadService } from 'src/app/data/services/upload.service';
import { AuteursService } from 'src/app/data/services/auteurs.service';
import { TypeLivreService } from 'src/app/data/services/types.service';
import { environment } from 'src/environments/environment';

type LivreVm = {
  id?: number;
  titre?: string;
  isbn?: string;
  genre?: string;
  stock?: number;
  disponible?: boolean;
  datepublication?: string;
  photoUrl?: string; // /files/xxx.jpg OR absolute
};
type Order = 'asc' | 'desc';
type SortBy = 'id' | 'datepublication' | 'titre' | 'stock';
@Component({
  selector: 'app-livres',
  templateUrl: './livres.component.html'
})
export class LivresComponent implements OnInit {
  // data
  livres: LivreVm[] = [];
  loading = true;
  auteurs: any[] = [];
  types: any[] = [];

  // filters (tri desc par défaut)


  // modal create
  modalOpen = false;
  saving = false;
  imageFile: File | null = null;
  imagePreview: string | null = null;
  uploadedUrl: string | null = null;
filters = this.fb.group({
    q: this.fb.control<string>('', { nonNullable: true }),
    typeId: this.fb.control<number | null>(null),
    dispo: this.fb.control<boolean | null>(null),
    from: this.fb.control<string>(''),
    to: this.fb.control<string>(''),
    sortBy: this.fb.control<SortBy>('id', { nonNullable: true }),
    order: this.fb.control<Order>('desc', { nonNullable: true }),
  });
  form = this.fb.group({
    titre: ['', [Validators.required, Validators.minLength(2)]],
    isbn: [''],
    genre: [''],
    datePublication: [''],
    stock: [1, [Validators.min(0)]],
    disponible: [true],
    auteurId: [null, Validators.required],
    typeId: [null, Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private api: LivresService,
    private upload: UploadService,
    private auteursApi: AuteursService,
    private typesApi: TypeLivreService
  ) {}

  ngOnInit() {
    this.typesApi.getAll().subscribe(r => (this.types = r ?? []));
    this.auteursApi.list().subscribe(r => (this.auteurs = r ?? []));
    this.bindFilters();
    this.refresh(); // première charge (tri desc)
  }

  private bindFilters() {
    this.filters.valueChanges
      .pipe(debounceTime(250), distinctUntilChanged())
      .subscribe(() => this.refresh());
  }

  private ymd(d?: string | null) {
    if (!d) return undefined;
    const dt = new Date(d);
    if (isNaN(dt.getTime())) return undefined;
    return new Date(dt.getTime() - dt.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
  }

  refresh() {
    this.loading = true;
    const f = this.filters.value;
    const params: any = {
      sortBy: f.sortBy || 'id',
      order: f.order || 'desc',
    };
    if (f.q) params.q = f.q;
    if (f.typeId != null) params.typeId = f.typeId;
    if (f.dispo != null) params.dispo = f.dispo;
    if (f.from) params.from = this.ymd(f.from);
    if (f.to) params.to = this.ymd(f.to);

    this.api.getAll(params).subscribe({
      next: (res) => {
        this.livres = res ?? [];
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  // helpers UI
  trackById: TrackByFunction<LivreVm> = (_, b) => b.id!;
  imageUrl(b: LivreVm | null) {
    if (!b?.photoUrl) return null;
    return b.photoUrl.startsWith('http')
      ? b.photoUrl
      : `${environment.apiOrigin}${b.photoUrl}`;
  }

  // modal create
  openModal() {
    this.form.reset({ disponible: true, stock: 1 });
    this.imageFile = null;
    this.imagePreview = null;
    this.uploadedUrl = null;
    this.modalOpen = true;
  }
  closeModal() {
    this.modalOpen = false;
  }

  onFile(e: any) {
    const f = e.target.files?.[0] as File;
    if (!f) {
      this.imageFile = null;
      this.imagePreview = null;
      return;
    }
    this.imageFile = f;
    const reader = new FileReader();
    reader.onload = () => (this.imagePreview = reader.result as string);
    reader.readAsDataURL(f);
  }

  private toYMD(v?: string | null): string | undefined {
    if (!v) return undefined;
    const d = new Date(v);
    if (isNaN(d.getTime())) return undefined;
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
  }

  async submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    try {
      if (this.imageFile) {
        const up = await this.upload.upload(this.imageFile).toPromise();
        this.uploadedUrl = up?.url ?? null; // ex: /files/xxx.jpg
      }
      const raw = this.form.getRawValue();
      const payload: any = {
        titre: (raw.titre ?? '').trim(),
        isbn: raw.isbn || undefined,
        genre: raw.genre || undefined,
        disponible: !!raw.disponible,
        stock: Number(raw.stock ?? 0),
        datepublication: this.toYMD(raw.datePublication),
        photoUrl: this.uploadedUrl || undefined,
        auteur: raw.auteurId ? { id: raw.auteurId } : null,
        typeLivre: raw.typeId ? { id: raw.typeId } : null,
      };
      await this.api.create(payload).toPromise();
      this.saving = false;
      this.modalOpen = false;
      this.refresh();
    } catch (e) {
      this.saving = false;
      console.error(e);
    }
  }

  remove(id?: number) {
    if (!id) return;
    if (!confirm('Supprimer ce livre ?')) return;
    this.api.delete(id).subscribe(() => this.refresh());
  }
}
