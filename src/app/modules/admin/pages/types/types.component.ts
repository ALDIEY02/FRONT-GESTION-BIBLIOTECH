// src/app/modules/admin/pages/type-livres/type-livres.component.ts
import { Component, OnInit, HostListener } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { TypeLivre } from 'src/app/data/schemas/typeLivre';
import { TypeLivreService } from 'src/app/data/services/types.service';

@Component({
  selector: 'app-type-livres',
  templateUrl: './types.component.html',
  standalone:false
})
export class TypeLivresComponent implements OnInit {
  items: TypeLivre[] = [];
  filtered: TypeLivre[] = [];
  q = ''; // petite recherche client

  modalOpen = false;
  saving = false;
  editingId: number | null = null;
  toast: { type: 'success'|'error'; msg: string } | null = null;

  // si l'utilisateur modifie manuellement le slug, on n’auto-synchronise plus
  slugTouchedManually = false;

  form = this.fb.group({
    libelle: ['', [Validators.required, Validators.minLength(2)]],
    slug: ['', [Validators.required, Validators.pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)]],
  });

  constructor(private fb: FormBuilder, private api: TypeLivreService) {}

  ngOnInit() {
    this.load();
    // auto-slug: on met à jour slug si pas touché manuellement
    this.form.controls.libelle.valueChanges.subscribe(v => {
      if (!this.slugTouchedManually) {
        const s = this.toSlug(v ?? '');
        this.form.controls.slug.setValue(s, { emitEvent: false });
      }
    });
    this.form.controls.slug.valueChanges.subscribe(() => {
      // si l’utilisateur tape dans slug lui-même, on gèle l’auto-sync
      this.slugTouchedManually = true;
    });
  }

  load() {
    this.api.getAll().subscribe({
      next: res => { this.items = res ?? []; this.applyFilter(); },
      error: () => this.flash('error', 'Impossible de charger les types de livre.')
    });
  }

  applyFilter() {
    const q = (this.q || '').toLowerCase().trim();
    this.filtered = !q ? this.items : this.items.filter(i =>
      i.libelle?.toLowerCase().includes(q) || i.slug?.toLowerCase().includes(q)
    );
  }

  openCreateModal() {
    this.editingId = null;
    this.slugTouchedManually = false;
    this.form.reset();
    this.modalOpen = true;
  }

  openEditModal(row: TypeLivre) {
    this.editingId = row.id ?? null;
    this.slugTouchedManually = true; // ne pas auto-écraser le slug d’un item existant
    this.form.reset({
      libelle: row.libelle,
      slug: row.slug
    });
    this.modalOpen = true;
  }

  closeModal() { this.modalOpen = false; }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const { libelle, slug } = this.form.getRawValue();
    const payload: Partial<TypeLivre> = {
      libelle: (libelle ?? '').trim(),
      slug: (slug ?? '').trim()
    };

    this.saving = true;

    const obs = this.editingId
      ? this.api.update(this.editingId, payload)
      : this.api.create(payload);

    obs.subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.flash('success', this.editingId ? 'Type de livre modifié.' : 'Type de livre ajouté.');
        this.load();
      },
      error: (e) => {
        this.saving = false;
        const msg = (e?.error && typeof e.error === 'string') ? e.error : "Une erreur s'est produite.";
        this.flash('error', msg);
      }
    });
  }

  remove(row: TypeLivre) {
    if (!row.id) return;
    if (!confirm(`Supprimer le type "${row.libelle}" ?`)) return;
    this.api.delete(row.id).subscribe({
      next: () => { this.flash('success', 'Type supprimé.'); this.load(); },
      error: () => this.flash('error', 'Suppression impossible.')
    });
  }

  toSlug(s: string) {
    return (s || '')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // accents
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  flash(type: 'success'|'error', msg: string) {
    this.toast = { type, msg };
    setTimeout(() => { if (this.toast?.msg === msg) this.toast = null; }, 2500);
  }

  @HostListener('document:keydown.escape') onEsc() {
    if (this.modalOpen) this.closeModal();
  }
}
