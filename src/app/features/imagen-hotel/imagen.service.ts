import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ImagenHotel {
  id: number;
  nombreHotel: string;
  nombreHabitacion: string;
  imagenUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class ImagenService {
  private apiUrl = 'http://localhost:8091/api/imagen/listar-todas';

  constructor(private http: HttpClient) {}

  listarTodas(): Observable<ImagenHotel[]> {
    return this.http.get<ImagenHotel[]>(this.apiUrl);
  }
}
