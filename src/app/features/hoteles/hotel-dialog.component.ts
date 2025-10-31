import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, Validators } from '@angular/forms';
import { Hotel } from './hotel.model';

@Component({
  selector: 'app-hotel-dialog',
  template: `
    <h2 mat-dialog-title>{{ data ? 'Editar Hotel' : 'Agregar Hotel' }}</h2>
    <form [formGroup]="form" class="dialog-form">
      <mat-form-field>
        <mat-label>Nombre</mat-label>
        <input matInput formControlName="name">
      </mat-form-field>

      <mat-form-field>
        <mat-label>Descripción</mat-label>
        <textarea matInput formControlName="description"></textarea>
      </mat-form-field>

      <mat-form-field>
        <mat-label>Dirección</mat-label>
        <input matInput formControlName="direccion">
      </mat-form-field>

      <div class="dialog-actions">
        <button mat-stroked-button (click)="close()">Cancelar</button>
        <button mat-flat-button color="primary" [disabled]="form.invalid" (click)="save()">Guardar</button>
      </div>
    </form>
  `,
  styles: [`
    .dialog-form { display: flex; flex-direction: column; gap: 12px; width: 100%; }
    .dialog-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; }
  `]
})
export class HotelDialogComponent {
  form = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    direccion: ['']
  });

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<HotelDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data?: Hotel
  ) {
    if (data) this.form.patchValue(data);
  }

  save() {
    if (this.form.valid) this.dialogRef.close(this.form.value);
  }

  close() {
    this.dialogRef.close();
  }
}
