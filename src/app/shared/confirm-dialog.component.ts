import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector:'app-confirm-dialog',
  standalone:true,
  imports:[MatDialogModule, MatButtonModule],
  template:`
  <h2 mat-dialog-title>{{data.title||'Confirmation'}}</h2>
  <div mat-dialog-content>{{data.message||'Confirmer ?'}}</div>
  <div mat-dialog-actions style="justify-content:flex-end;gap:8px">
    <button mat-stroked-button (click)="ref.close(false)">Annuler</button>
    <button mat-flat-button color="primary" (click)="ref.close(true)">Confirmer</button>
  </div>
  `
})
export class ConfirmDialogComponent {
  constructor(public ref: MatDialogRef<ConfirmDialogComponent>, @Inject(MAT_DIALOG_DATA) public data:any){}
}
