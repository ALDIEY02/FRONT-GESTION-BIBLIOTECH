// src/app/modules/admin/pages/auteurs/auteurs.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuteursService } from '../../../../data/services/auteurs.service';

@Component({
  selector: 'app-auteurs',
  templateUrl: './auteurs.component.html',
})
export class AuteursComponent implements OnInit {
  auteurs: any[] = [];
  form = this.fb.group({
    nom: ['', Validators.required],
    bio: ['']
  });

  constructor(private fb: FormBuilder, private api: AuteursService) {}

  ngOnInit() { this.load(); }

  load() {
    this.api.getAll().subscribe((res: any) => this.auteurs = res?.data ?? res ?? []);
  }

  submit() {
    if (this.form.invalid) return;
    const payload = this.form.getRawValue() as any;
    // s’assurer que 'nom' est string
    payload.nom = payload.nom ?? '';
    this.api.create(payload).subscribe(() => { this.form.reset(); this.load(); });
  }

  remove(id: number) {
    this.api.delete(id).subscribe(() => this.load());
  }
}
