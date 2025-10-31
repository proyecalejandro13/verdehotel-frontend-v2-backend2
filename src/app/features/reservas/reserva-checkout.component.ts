import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ReservasService } from './reservas.service';
import { HabitacionesService } from '../habitaciones/habitaciones.service';

@Component({
  selector: 'app-reserva-checkout',
  templateUrl: './reserva-checkout.component.html',
  styleUrls: ['./reserva-checkout.component.css']
})
export class ReservaCheckoutComponent implements OnInit {

  form!: FormGroup;
  habitaciones: any[] = [];
  editMode = false;

  constructor(
    private dialogRef: MatDialogRef<ReservaCheckoutComponent>,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private reservasService: ReservasService,
    private habitacionesService: HabitacionesService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
  this.editMode = !!this.data;

  this.form = this.fb.group({
    usuarioId: [Number(localStorage.getItem('usuarioId')) || 1],
    habitacionId: ['', Validators.required],
    fechaInicio: ['', Validators.required],
    fechaFin: ['', Validators.required],
    estado: ['PENDIENTE', Validators.required]
  });

  if (this.editMode && this.data) {
    this.form.patchValue({
      habitacionId: this.data.habitacion?.id ?? this.data.habitacionId ?? '',
      fechaInicio: this.data.fechaInicio ? new Date(this.data.fechaInicio) : '',
      fechaFin: this.data.fechaFin ? new Date(this.data.fechaFin) : '',
      estado: this.data.estado ?? 'PENDIENTE'
    });
  }

  // ✅ Carga habitaciones desde el backend
  this.habitacionesService.getAll().subscribe({
    next: (h) => this.habitaciones = h,
    error: (err) => console.error('Error al cargar habitaciones:', err)
  });
}


  // ✅ Guardar reserva (crear o editar)
  onSave(): void {
    if (this.form.invalid) {
      this.snackBar.open('⚠️ Completa todos los campos obligatorios', 'Cerrar', {
        duration: 3000,
        horizontalPosition: 'right',
        verticalPosition: 'top'
      });
      return;
    }

    const formValue = this.form.value;

    if (this.editMode) {
      // 🟡 Modo edición
      const reservaEditada = {
        id: this.data.id,
        usuario: { id: formValue.usuarioId },
        habitacion: { id: formValue.habitacionId },
        fechaInicio: formValue.fechaInicio,
        fechaFin: formValue.fechaFin,
        estado: formValue.estado
      };

      this.reservasService.update(reservaEditada).subscribe({
        next: () => {
          this.snackBar.open('✅ Reserva actualizada correctamente', 'Cerrar', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
          this.dialogRef.close('ok');
        },
        error: (err) => {
          console.error('Error al actualizar reserva:', err);
          this.snackBar.open('❌ Error al actualizar la reserva', 'Cerrar', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
        }
      });

    } else {
      // 🟢 Modo creación
      const nuevaReserva = {
        usuario: { id: formValue.usuarioId },
        habitacion: { id: formValue.habitacionId },
        fechaInicio: formValue.fechaInicio,
        fechaFin: formValue.fechaFin,
        estado: formValue.estado
      };

      this.reservasService.create(nuevaReserva).subscribe({
        next: () => {
          this.snackBar.open('✅ Reserva creada con éxito', 'Cerrar', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
          this.dialogRef.close('ok');
        },
        error: (err) => {
          console.error('Error al registrar reserva:', err);
          this.snackBar.open('❌ Error al crear la reserva', 'Cerrar', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
        }
      });
    }
  }

  // ❌ Cancelar
  onCancel(): void {
    this.dialogRef.close();
  }
}
