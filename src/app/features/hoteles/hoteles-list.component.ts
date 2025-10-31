import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HotelesService } from './hoteles.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hotel-list',
  templateUrl: './hotel-list.component.html',
  styleUrls: ['./hotel-list.component.css']
})
export class HotelListComponent implements OnInit {
  hoteles: any[] = [];

  constructor(
    private svc: HotelesService,
    private snack: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit() {
    this.cargarHoteles();
  }

  cargarHoteles() {
    this.svc.getAll().subscribe(r => this.hoteles = r);
  }

  abrirFormulario(hotel?: any) {
    const nombre = prompt('Nombre del hotel', hotel?.nombre || '');
    const ciudad = prompt('Ciudad', hotel?.ciudad || '');
    const direccion = prompt('Dirección', hotel?.direccion || '');
    const estrellas = prompt('Estrellas (1-5)', hotel?.estrellas || '');
    const precio = prompt('Precio', hotel?.precio || '');

    if (!nombre || !ciudad) return;

    const nuevoHotel = { nombre, ciudad, direccion, estrellas: +estrellas, precio: +precio };

    if (hotel) {
  const hotelActualizado = { id: hotel.id, ...nuevoHotel };
this.svc.update(hotel.id, nuevoHotel).subscribe(() => {
  this.snack.open('Hotel actualizado', 'Cerrar', { duration: 2000 });
  this.cargarHoteles();
});

}
 else {
      this.svc.create(nuevoHotel).subscribe(() => {
        this.snack.open('Hotel creado', 'Cerrar', { duration: 2000 });
        this.cargarHoteles();
      });
    }
  }

  eliminar(id: number) {
    if (confirm('¿Seguro que deseas eliminar este hotel?')) {
      this.svc.delete(id).subscribe(() => {
        this.snack.open('Hotel eliminado', 'Cerrar', { duration: 2000 });
        this.cargarHoteles();
      });
    }
  }
}
