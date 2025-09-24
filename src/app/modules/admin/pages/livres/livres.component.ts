// src/app/modules/admin/pages/livres/livres.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { LivresService } from '../../../../data/services/livres.service';

@Component({
  selector: 'app-livres',
  templateUrl: './livres.component.html',
})
export class LivresComponent implements OnInit {
  livres: any[] = [];
  form = this.fb.group({
    titre: ['', Validators.required],
    genre: ['', Validators.required],
    datePublication: ['', Validators.required],
    nombre: [1, Validators.min(0)]
  });

  constructor(private fb: FormBuilder, private api: LivresService) {}

  ngOnInit() { this.load(); }
  load() { this.api.getAll().subscribe(res => this.livres = res?.data ?? res ?? []); }
  submit() {
    if (this.form.invalid) return;
    this.api.create(this.form.value).subscribe(() => { this.form.reset(); this.load(); });
  }
  remove(id: number) { this.api.delete(id).subscribe(() => this.load()); }
}
