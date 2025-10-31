import { Component, Inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ReservasService } from '../reservas/reservas.service';

@Component({
  selector: 'app-reserva-form',
  templateUrl: './reserva-form.component.html',
  styleUrls: ['./reserva-form.component.css']
})
export class ReservaFormComponent {

  form = this.fb.group({
    fechaInicio: ['', Validators.required],
    fechaFin: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private reservasService: ReservasService,
    private dialogRef: MatDialogRef<ReservaFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any // Recibe el objeto habitacion
  ) {}

  getUserIdFromToken(): number | null {
  const token = localStorage.getItem('token');
  if (!token) {
    console.error('Token no encontrado en localStorage');
    return null;
  }
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.userId || null;  // ✅ cambiar 'id' a 'userId'
  } catch (error) {
    console.error('Error leyendo el token', error);
    return null;
  }
}


  confirmar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const userId = this.getUserIdFromToken();
    if (!userId) {
      alert('No se pudo obtener el ID del usuario. Vuelva a iniciar sesión.');
      return;
    }

    const reserva = {
      fechaInicio: this.form.value.fechaInicio,
      fechaFin: this.form.value.fechaFin,
      habitacion: { id: this.data.id },
      usuario: { id: userId },
      estado: 'CONFIRMADA'
    };

    console.log('Reserva enviada al backend:', reserva);

    this.reservasService.create(reserva).subscribe({
      next: () => {
        alert('Reserva registrada exitosamente');
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error('Error al registrar la reserva:', err);
        alert('No se pudo completar la reserva');
      }
    });
  }

  cancelar(): void {
    this.dialogRef.close(false);
  }
}

