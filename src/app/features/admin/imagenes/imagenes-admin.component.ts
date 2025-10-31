import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Hotel {
  id: number;
  nombre: string;
}

interface Imagen {
  id?: number;
  url: string;
  hotelId: number;
  habitacionId?: number;
}

@Component({
  selector: 'app-imagenes-admin',
  templateUrl: './imagenes-admin.component.html',
  styleUrls: ['./imagenes-admin.component.css']
})
export class ImagenesAdminComponent implements OnInit {
  hoteles: Hotel[] = [];
  imagenes: any[] = [];
  nuevaImagen: Imagen = { url: '', hotelId: 0 };
  imagenPreview: string | ArrayBuffer | null = null;
  loading = false;

  private baseUrl = 'http://localhost:8091/api/imagen';
  private hotelesUrl = 'http://localhost:8091/api/hotel/lista'; // Asegúrate de tener este endpoint

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.cargarHoteles();
    this.cargarImagenes();
  }

  cargarHoteles(): void {
    this.http.get<Hotel[]>(this.hotelesUrl).subscribe({
      next: (data) => this.hoteles = data,
      error: (err) => console.error('Error cargando hoteles', err)
    });
  }

  cargarImagenes(): void {
    this.loading = true;
    this.http.get<any[]>(`${this.baseUrl}/lista`)
      .subscribe({
        next: (data) => {
          this.imagenes = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error al cargar imágenes', err);
          this.loading = false;
        }
      });
  }

  guardarImagen(): void {
    if (!this.nuevaImagen.hotelId || !this.nuevaImagen.url) {
      alert('Selecciona un hotel y completa la URL.');
      return;
    }

    const payload = {
      url: this.nuevaImagen.url,
      hotel: { id: this.nuevaImagen.hotelId }
    };

    this.http.post(`${this.baseUrl}/registra`, payload)
      .subscribe({
        next: () => {
          alert('Imagen guardada con éxito.');
          this.nuevaImagen = { url: '', hotelId: 0 };
          this.imagenPreview = null;
          this.cargarImagenes();
        },
        error: (err) => {
          console.error('Error al subir imagen', err);
          alert('Error al subir la imagen.');
        }
      });
  }

  eliminarImagen(id: number): void {
    if (confirm('¿Seguro que deseas eliminar esta imagen?')) {
      this.http.delete(`${this.baseUrl}/elimina/${id}`)
        .subscribe({
          next: () => this.imagenes = this.imagenes.filter(img => img.id !== id),
          error: (err) => console.error('Error al eliminar imagen', err)
        });
    }
  }
}

