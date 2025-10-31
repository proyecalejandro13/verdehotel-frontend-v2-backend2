import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Comentario {
  id: number;
  comentario: string;
  fecha: string;
  rating: number;
  hotel_id: number;
  usuario_id: number;
}

@Injectable({ providedIn: 'root' })
export class ComentariosService {
  private apiUrl = 'http://localhost:8091/api/comentarios';

  constructor(private http: HttpClient) {}

  getComentarios(): Observable<Comentario[]> {
    return this.http.get<Comentario[]>(this.apiUrl);
  }
}
