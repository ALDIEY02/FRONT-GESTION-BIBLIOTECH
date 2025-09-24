import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { UsersService } from '../../../core/services/users.service';

function matchPasswords(ctrl: AbstractControl){
  const p = ctrl.get('password')?.value;
  const c = ctrl.get('password_confirmation')?.value;
  return p && c && p===c ? null : { mismatch: true };
}

@Component({
  standalone: true,
  selector:'app-register',
  templateUrl:'./register.component.html',
  styleUrls:['./register.component.css'],
  imports:[ReactiveFormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule]
})
export class RegisterComponent{
  hide=true;
  form = this.fb.group({
    nom:['', Validators.required],
    prenom:['', Validators.required],
    numero:['', Validators.required],
    email:['', [Validators.required, Validators.email]],
    password:['',[Validators.required, Validators.minLength(4)]],
    password_confirmation:['', Validators.required],
    profilNom:['lecteur']
  }, { validators: matchPasswords });

  constructor(private fb:FormBuilder, private users:UsersService, private router:Router){}
  submit(){
    if(this.form.invalid) return;
    this.users.create(this.form.value).subscribe(() => {
      this.router.navigateByUrl('/auth/login');
    });
  }
}
