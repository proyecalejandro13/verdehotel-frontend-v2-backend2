import { Component, OnInit } from '@angular/core';
import { ImagenService } from '../imagen-hotel/imagen.service'; // asegúrate de la ruta correcta

interface ImagenHotel {
  id: number;
  nombreHotel: string;
  nombreHabitacion: string;
  imagenUrl: string;
}

@Component({
  selector: 'app-imagenes-hotel',
  templateUrl: './imagenes-hotel.component.html',
  styleUrls: ['./imagenes-hotel.component.css']
})
export class ImagenesHotelComponent implements OnInit {
  imagenes: ImagenHotel[] = [];
  cargando = false;

  constructor(private imagenService: ImagenService) {}

  ngOnInit(): void {
    this.cargarImagenes();
  }

cargarImagenes(): void {
  this.cargando = true;
  this.imagenService.listarTodas().subscribe({
    next: (data) => {
      console.log('📸 Imágenes recibidas:', data); // 👈 Agrega esta línea
      this.imagenes = data;
      this.cargando = false;
    },
    error: (err) => {
      console.error('❌ Error al cargar imágenes:', err);
      this.cargando = false;
    }
  });
}

}
