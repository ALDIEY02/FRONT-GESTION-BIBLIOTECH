// src/app/shared/ui/success-borrow-dialog.component.ts
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

type Data = { title: string; message: string };

@Component({
  standalone: true,
  selector: 'app-success-borrow-dialog',
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: `
  <div class="p-4 max-w-[420px]">
    <div class="flex items-center gap-3 mb-2">
      <mat-icon class="text-green-500" aria-hidden="true">check_circle</mat-icon>
      <h3 class="m-0 text-lg">{{ data.title }}</h3>
    </div>
    <p class="m-0 mb-4 text-[14px] text-slate-600">{{ data.message }}</p>

    <div class="flex justify-end gap-2">
      <button mat-stroked-button (click)="close()">Fermer</button>
      <button mat-flat-button color="primary" (click)="close()">OK</button>
    </div>
  </div>
  `,
  styles: [`
    :host ::ng-deep .mat-mdc-dialog-surface { border-radius: 16px !important; }
  `]
})
export class SuccessBorrowDialog {
  constructor(
    private ref: MatDialogRef<SuccessBorrowDialog>,
    @Inject(MAT_DIALOG_DATA) public data: Data
  ) {
    // auto-close après 1,8s pour un flow fluide (optionnel)
    setTimeout(() => this.ref.close(), 1800);
  }
  close() { this.ref.close(); }
}
