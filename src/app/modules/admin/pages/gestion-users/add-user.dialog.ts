import { Component, Inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UsersService } from 'src/app/data/services/users.service';
import { RoleService } from 'src/app/data/services/role.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-user-dialog',
  templateUrl: './add-user.dialog.html',
  styleUrls: ['./add-user.dialog.css']
})
export class AddUserDialog {
  showPwd = false;
  roles = this.roleService.getAll();

  form = this.fb.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    numero: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    password_confirmation: ['', Validators.required],
    profilNom: ['lecteur', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private api: UsersService,
    private roleService: RoleService,
    private toast: ToastrService,
    private ref: MatDialogRef<AddUserDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ){}

  save(){
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    if (v.password !== v.password_confirmation) { this.toast.error('Mots de passe différents'); return; }
    this.api.create(v).subscribe({
      next: () => { this.toast.success('Utilisateur créé'); this.ref.close(true); },
      error: () => this.toast.error('Erreur création user')
    });
  }
  close(){ this.ref.close(false); }
}
