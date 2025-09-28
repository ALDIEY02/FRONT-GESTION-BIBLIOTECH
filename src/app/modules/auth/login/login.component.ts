// src/app/modules/auth/login/login.component.ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { AuthService } from 'src/app/data/services/auth/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,                 // ← pour routerLink dans le template
    MatCardModule,                // ← pour <mat-card>
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatCheckboxModule,            // ← si tu utilises <mat-checkbox>
    MatProgressSpinnerModule      // ← pour <mat-progress-spinner>
  ]
})
export class LoginComponent {
  hide = true;
  loading = false;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [true]
  });

  // ← corrige les *ngIf="fc..." dans le template
  get fc() { return this.form.controls; }

  onSubmit() {
    if (this.form.invalid) return;
    const { email, password } = this.form.getRawValue();
    this.loading = true;
    this.auth.login({ email: email!, password: password! }).subscribe({
      next: (user) => {
        const role = user.profil?.role;
        if (role === 'admin') this.router.navigate(['/admin']);
        else this.router.navigate(['/lecteur']);
      },
      error: (err) => alert(err?.message || 'Connexion échouée'),
      complete: () => (this.loading = false)
    });
  }

  // ← évite l’erreur (méthode appelée par (click)="onPasskey()")
  onPasskey() {
    // TODO: intégrer WebAuthn/Passkeys plus tard
    console.log('Passkey clicked');
  }
}
