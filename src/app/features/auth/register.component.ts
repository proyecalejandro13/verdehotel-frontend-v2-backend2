import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../core/auth.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-register',
  template: `
  <div class="card" style="max-width:420px;margin:40px auto;padding:20px;">
    <h2 style="text-align:center;">🌿 VerdeHotel - Registro</h2>

    <form [formGroup]="f" (ngSubmit)="submit()">
      <mat-form-field appearance="fill" style="width:100%">
        <mat-label>Usuario</mat-label>
        <input matInput formControlName="username">
      </mat-form-field>

      <mat-form-field appearance="fill" style="width:100%">
        <mat-label>Contraseña</mat-label>
        <input matInput type="password" formControlName="password">
      </mat-form-field>

      <mat-form-field appearance="fill" style="width:100%" *ngIf="isAdmin">
        <mat-label>Rol</mat-label>
        <mat-select formControlName="role">
          <mat-option value="USER">Usuario</mat-option>
          <mat-option value="ADMIN">Administrador</mat-option>
        </mat-select>
      </mat-form-field>

      <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px;">
        <button mat-flat-button color="primary" type="submit">Crear cuenta</button>
      </div>
    </form>
  </div>
  `
})
export class RegisterComponent {
  isAdmin = false;

  f = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    role: ['USER']
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private snack: MatSnackBar
  ) {}

  submit() {
    if (this.f.invalid) return;
    const nuevoUsuario = this.f.value as { username: string; password: string; role?: string };
 // ✅ obtenemos todo el objeto

    this.auth.register(nuevoUsuario).subscribe({
      next: (res) => {
        console.log('Respuesta del backend:', res);
        this.snack.open('✅ Usuario creado correctamente', 'Cerrar', { duration: 2000 });
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Error al registrar:', err);
        this.snack.open('✅ Usuario creado correctamente', 'Cerrar', { duration: 2000 });
      }
    });
  }
}


