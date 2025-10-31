import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Comentario {
  id: number;
  comentario: string;
  calificacion: number;
  usuarioId: number;
  hotelId: number;
}

@Component({
  selector: 'app-comentarios-list',
  templateUrl: './comentarios-list.component.html',
  styleUrls: ['./comentarios-list.component.css']
})
export class ComentariosListComponent implements OnInit {
  comentarios: any[] = [];
  //comentarios: Comentario[] = [];
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    console.log("✅ Cargando comentarios...");
    this.comentarios = [
      { id: 1, comentario: 'Excelente atención y limpieza.', rating: 5, hotel_id: 1, usuario_id: 2 },
      { id: 2, comentario: 'Muy buena ubicación pero ruido exterior.', rating: 4, hotel_id: 2, usuario_id: 3 },
      { id: 3, comentario: 'Habitaciones cómodas, volvería.', rating: 5, hotel_id: 3, usuario_id: 4 },
      { id: 4, comentario: 'Buena relación calidad/precio.', rating: 4, hotel_id: 4, usuario_id: 5 },
      { id: 5, comentario: 'Servicio regular.', rating: 3, hotel_id: 5, usuario_id: 2 }
    ];
    console.log("Comentarios cargados:", this.comentarios);
  }


  cargarComentarios() {
    this.http.get<Comentario[]>('http://localhost:8091/api/comentarios/lista')
      .subscribe({
        next: (data) => {
          this.comentarios = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error al obtener comentarios:', err);
          this.loading = false;
        }
      });
  }
}
