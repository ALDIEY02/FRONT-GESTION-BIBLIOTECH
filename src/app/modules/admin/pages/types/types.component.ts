// src/app/modules/admin/pages/types/types.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { TypesService } from '../../../../data/services/types.service';

@Component({
  selector: 'app-types',
  templateUrl: './types.component.html',
})
export class TypesComponent implements OnInit {
  items: any[] = [];
  form = this.fb.group({
    libelle: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private api: TypesService) {}

  ngOnInit() { this.load(); }
  load() { this.api.getAll().subscribe(res => this.items = res?.data ?? res ?? []); }
  submit() {
    if (this.form.invalid) return;
    this.api.create(this.form.value).subscribe(() => { this.form.reset(); this.load(); });
  }
  remove(id: number) { this.api.delete(id).subscribe(() => this.load()); }
}
