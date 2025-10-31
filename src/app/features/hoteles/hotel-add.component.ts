import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HotelesService } from './hoteles.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-hotel-add',
  templateUrl: './hotel-add.component.html',
  styleUrls: ['./hotel-add.component.css']
})
export class HotelAddComponent {
  hotel = { nombre: '', ciudad: '', direccion: '', estrellas: 1, precio: 0 };

  constructor(
    private svc: HotelesService,
    private router: Router,
    private snack: MatSnackBar
  ) {}

  guardar() {
    if (!this.hotel.nombre || !this.hotel.ciudad) {
      this.snack.open('Por favor completa todos los campos obligatorios.', 'Cerrar', { duration: 2500 });
      return;
    }

    this.svc.create(this.hotel).subscribe(() => {
      this.snack.open('Hotel agregado correctamente ✅', 'Cerrar', { duration: 2000 });
      this.router.navigate(['/hoteles']);
    });
  }
}
