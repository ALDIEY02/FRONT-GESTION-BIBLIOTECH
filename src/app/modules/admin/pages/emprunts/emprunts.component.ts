// src/app/modules/admin/pages/emprunts/emprunts.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { EmpruntsService } from '../../../../data/services/emprunts.service';

@Component({
  selector: 'app-emprunts',
  templateUrl: './emprunts.component.html',
})
export class EmpruntsComponent implements OnInit {
  items: any[] = [];
  form = this.fb.group({
    livreId: [null, Validators.required],
    userId: [null, Validators.required],
    dateDebut: ['', Validators.required],
    dateFinPrev: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private api: EmpruntsService) {}

  ngOnInit() { this.load(); }
  load() { this.api.getAll().subscribe(res => this.items = res?.data ?? res ?? []); }
submit() {
  if (this.form.invalid) return;

  const raw = this.form.getRawValue();

  // On renomme le champ pour respecter l'interface Emprunt
  const payload = {
    livreId: Number(raw.livreId),
    userId: Number(raw.userId),
    dateDebut: raw.dateDebut as string,
    dateFinPrevu: (raw as any).dateFinPrev as string // <— mapping ici
  };

  this.api.create(payload).subscribe(() => {
    this.form.reset();
    this.load();
  });
}


  close(e: any) { this.api.close(e.id).subscribe(() => this.load()); }
}
