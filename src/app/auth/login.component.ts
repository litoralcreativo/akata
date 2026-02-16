import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationMockService } from '../auth/authentication.mock';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'akata-login',
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule, MatInputModule, MatIconModule, MatCardModule],
  template: `
    <div class="login-container">
      <mat-card>
        <mat-card-header>
          <h2>Iniciar sesión</h2>
        </mat-card-header>
        <form
          [formGroup]="form"
          (ngSubmit)="onSubmit()"
          aria-label="Formulario de inicio de sesión"
        >
          <mat-form-field appearance="outline">
            <mat-label>Usuario</mat-label>
            <input matInput formControlName="username" autocomplete="username" required />
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Contraseña</mat-label>
            <input
              matInput
              type="password"
              formControlName="password"
              autocomplete="current-password"
              required
            />
          </mat-form-field>
          <button
            mat-raised-button
            color="primary"
            type="submit"
            [disabled]="form.invalid || loading()"
          >
            <mat-icon>login</mat-icon> Entrar
          </button>
          @if (error()) {
            <div class="error">{{ error() }}</div>
          }
        </form>
      </mat-card>
    </div>
  `,
  styles: `
    .login-container {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }
    form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      min-width: 320px;
      padding: 2rem;
    }
  `,
})
export class LoginComponent {
  form = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(
    private auth: AuthenticationMockService,
    private router: Router,
  ) {}

  async onSubmit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set(null);
    try {
      await this.auth.login(this.form.value.username!, this.form.value.password!);
      this.router.navigateByUrl('/');
    } catch (e) {
      this.error.set('Credenciales inválidas');
    } finally {
      this.loading.set(false);
    }
  }
}
