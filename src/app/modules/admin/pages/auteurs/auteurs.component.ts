// src/app/modules/admin/pages/auteurs/auteurs.component.ts
import { Component, OnInit, HostListener } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuteursService } from 'src/app/data/services/auteurs.service';
import { Auteur } from 'src/app/data/schemas/auteur';

@Component({
  selector: 'app-auteurs',
  templateUrl: './auteurs.component.html'
})
export class AuteursComponent implements OnInit {
  auteurs: Auteur[] = [];
  modalOpen = false;
  saving = false;
  toast: { type: 'success'|'error'; msg: string } | null = null;

  form = this.fb.group({
    nom: ['', [Validators.required, Validators.minLength(2)]],
    prenom: ['', [Validators.required, Validators.minLength(2)]],
    nationalite: [''],
    datenaissance: [''], // on enverra 'yyyy-MM-dd'
    email: ['', [Validators.email]],
    resume: ['']
  });

  constructor(private fb: FormBuilder, private api: AuteursService) {}

  ngOnInit() { this.load(); }

  load() {
    this.api.list().subscribe({
      next: (res) => this.auteurs = res ?? [],
      error: () => this.flash('error', 'Impossible de charger les auteurs.')
    });
  }

  openAddModal() {
    this.form.reset();
    this.modalOpen = true;
  }

  closeModal() { this.modalOpen = false; }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const raw = this.form.getRawValue();

    const payload: Auteur = {
      nom: raw.nom!.trim(),
      prenom: raw.prenom!.trim(),
      nationalite: raw.nationalite?.trim() || undefined,
      email: raw.email?.trim() || undefined,
      resume: raw.resume?.trim() || undefined,
      datenaissance: this.toYMD(raw.datenaissance) // string | undefined
    };

    this.saving = true;
    this.api.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.flash('success', 'Auteur ajouté avec succès.');
        this.load();
      },
      error: () => {
        this.saving = false;
        this.flash('error', "Échec de l'ajout de l’auteur.");
      }
    });
  }

  remove(id?: number) {
    if (!id) return;
    if (!confirm('Supprimer cet auteur ?')) return;
    this.api.delete(id).subscribe({
      next: () => { this.flash('success', 'Auteur supprimé.'); this.load(); },
      error: () => this.flash('error', 'Suppression impossible.')
    });
  }

  // Convertit input date (string ou '')
  private toYMD(v?: string | null): string | undefined {
    if (!v) return undefined;
    // v est déjà "yyyy-MM-dd" avec <input type="date"> dans la plupart des navigateurs
    // pour garantir: new Date(v).toISOString().slice(0,10) si besoin
    try {
      const d = new Date(v);
      if (isNaN(d.getTime())) return undefined;
      return new Date(d.getTime() - d.getTimezoneOffset()*60000).toISOString().slice(0, 10);
    } catch { return undefined; }
  }

  flash(type: 'success'|'error', msg: string) {
    this.toast = { type, msg };
    setTimeout(() => { if (this.toast?.msg === msg) this.toast = null; }, 2500);
  }

  @HostListener('document:keydown.escape') onEsc() {
    if (this.modalOpen) this.closeModal();
  }
}
