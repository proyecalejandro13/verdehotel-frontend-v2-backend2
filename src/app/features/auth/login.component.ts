import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../core/auth.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  template: `
    <div class="card" style="max-width:420px;margin:40px auto">
      <h2>VerdeHotel - Iniciar sesión</h2>
      <form [formGroup]="f" (ngSubmit)="submit()">
        <mat-form-field appearance="fill" style="width:100%">
          <mat-label>Usuario</mat-label>
          <input matInput formControlName="username">
        </mat-form-field>

        <mat-form-field appearance="fill" style="width:100%">
          <mat-label>Contraseña</mat-label>
          <input matInput type="password" formControlName="password">
        </mat-form-field>

        <div style="display:flex;gap:8px;justify-content:flex-end">
          <button mat-flat-button color="primary" type="submit">Ingresar</button>
        </div>

        <div style="text-align:center; margin-top: 12px;">
          <p>¿No tienes cuenta? <a routerLink="/auth/register">Regístrate aquí</a></p>
        </div>
      </form>
    </div>
  `
})
export class LoginComponent {
  f = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private snack: MatSnackBar
  ) {}

  submit() {
    if (this.f.invalid) return;

    const { username, password } = this.f.value;

    this.auth.login({ username, password }).subscribe({
      next: (res) => {
        console.log('✅ Login correcto:', res);

        // Guardar tokens
        if (res?.accessToken) {
          localStorage.setItem('accessToken', res.accessToken);
        }
        if (res?.refreshToken) {
          localStorage.setItem('refreshToken', res.refreshToken);
        }

        // ✅ NUEVO: guardar usuario actual en AuthService
        const usuario = {
          id: res.id || 1, // el backend debería enviar este dato
          username,
          role: res.role || 'USER'
        };
        this.auth.setUsuarioActual(usuario);

        this.snack.open('Inicio de sesión exitoso ✅', 'Cerrar', {
          duration: 2000,
          verticalPosition: 'top',
          panelClass: ['snack-success']
        });

        this.router.navigate(['/hoteles']);
      },
      error: (err) => {
        console.error('🔴 Error en login:', err);
        this.snack.open('Usuario o contraseña incorrectos ❌', 'Cerrar', {
          duration: 3000,
          verticalPosition: 'top',
          panelClass: ['snack-error']
        });
      }
    });
  }
}
