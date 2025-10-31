import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Servicio {
  id: number;
  descripcion: string;
  nombre: string;
  precio: number;
  hotelId: number;
}

@Component({
  selector: 'app-servicios-list',
  templateUrl: './servicios-list.component.html',
  styleUrls: ['./servicios-list.component.css']
})
export class ServiciosListComponent implements OnInit {
  
  servicios: Servicio[] = [];
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
  console.log("✅ Cargando servicios...");
  this.servicios = [
  { id: 1, descripcion: 'Desayuno variado incluido.', nombre: 'Desayuno Buffet', precio: 30.00, hotelId: 1 },
  { id: 2, descripcion: 'Internet de alta velocidad.', nombre: 'WiFi Premium', precio: 15.00, hotelId: 2 },
  { id: 3, descripcion: 'Acceso a jacuzzi y masajes.', nombre: 'Spa Completo', precio: 80.00, hotelId: 3 },
  { id: 4, descripcion: 'Piscina climatizada disponible.', nombre: 'Piscina', precio: 0.00, hotelId: 4 },
  { id: 5, descripcion: 'Servicio de movilidad.', nombre: 'Transporte al aeropuerto', precio: 50.00, hotelId: 5 }
];

  console.log("Servicios cargados:", this.servicios);
}



  cargarServicios() {
    this.http.get<Servicio[]>('http://localhost:8091/api/servicios/lista')
      .subscribe({
        next: (data) => {
          this.servicios = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error al obtener servicios:', err);
          this.loading = false;
        }
      });
  }
}
