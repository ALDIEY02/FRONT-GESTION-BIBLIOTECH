import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { UsersService } from '../../../../data/services/users.service';

@Component({ selector:'app-add-user-dialog', templateUrl:'./add-user.dialog.html' })
export class AddUserDialogComponent {
  hide=true;
  form = this.fb.group({
    nom:['', Validators.required],
    prenom:['', Validators.required],
    numero:['', Validators.required],
    email:['', [Validators.required, Validators.email]],
    password:['', [Validators.required, Validators.minLength(4)]],
    password_confirmation:['', Validators.required],
    profilNom:['lecteur', Validators.required]
  });
  constructor(private fb:FormBuilder, private ref:MatDialogRef<AddUserDialogComponent>, private api:UsersService){}
  save(){
    if(this.form.invalid) return;
    const v = this.form.getRawValue();
    if(v.password !== v.password_confirmation){ alert('Mots de passe différents'); return; }
    this.api.create(v).subscribe({ next: ()=> this.ref.close(true), error: ()=> alert('Erreur') });
  }
  close(){ this.ref.close(false); }
}
