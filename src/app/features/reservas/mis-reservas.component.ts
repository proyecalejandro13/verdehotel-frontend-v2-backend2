import { Component, OnInit } from '@angular/core';
import { ReservasService } from '../reservas/reservas.service';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-mis-reservas',
  templateUrl: './mis-reservas.component.html',
  styleUrls: ['./mis-reservas.component.css']
})
export class MisReservasComponent implements OnInit {
  reservas: any[] = [];
  loading = true;
  usuarioId!: number;

  constructor(
    private reservasService: ReservasService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
  const usuario = this.authService.getUsuarioActual();
  this.usuarioId = usuario?.id || 1; // ✅ ya no da error
  this.cargarReservas();
}


  cargarReservas(): void {
    this.reservasService.getByUsuario(this.usuarioId).subscribe({
  next: data => {
    console.log('Reservas cargadas:', data);
    this.reservas = data;
    this.loading = false;
  },
  error: err => {
    console.error('Error al cargar reservas:', err);
    this.loading = false;
  }
});

  }

  cancelar(id: number): void {
    if (confirm('¿Seguro que deseas cancelar la reserva?')) {
      this.reservasService.delete(id).subscribe({
        next: () => {
          alert('Reserva cancelada con éxito');
          this.cargarReservas();
        },
        error: err => console.error('Error al cancelar reserva:', err)
      });
    }
  }
}

