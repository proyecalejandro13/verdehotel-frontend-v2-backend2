import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ReservasService } from '../reservas/reservas.service';
import { HabitacionesService } from '../habitaciones/habitaciones.service';

@Component({
  selector: 'app-editar-reserva',
  templateUrl: './editar-reserva.component.html',
  styleUrls: ['./editar-reserva.component.css']
})
export class EditarReservaComponent implements OnInit {

  form!: FormGroup;
  habitaciones: any[] = [];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<EditarReservaComponent>,
    private snackBar: MatSnackBar,
    private reservasService: ReservasService,
    private habitacionesService: HabitacionesService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    // 🔹 Cargar habitaciones desde el backend
    this.habitacionesService.getAll().subscribe({
      next: (h) => this.habitaciones = h,
      error: (err) => console.error('Error al cargar habitaciones:', err)
    });

    // 🔹 Inicializar formulario con datos existentes
    this.form = this.fb.group({
   usuarioId: [this.data?.usuario?.id ?? (Number(localStorage.getItem('usuarioId')) || 1)],
      habitacionId: [this.data?.habitacion?.id || '', Validators.required],
      fechaInicio: [this.data?.fechaInicio ? new Date(this.data.fechaInicio) : '', Validators.required],
      fechaFin: [this.data?.fechaFin ? new Date(this.data.fechaFin) : '', Validators.required],
      estado: [this.data?.estado || 'PENDIENTE', Validators.required]
    });
  }

  // ✅ Guardar cambios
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
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
