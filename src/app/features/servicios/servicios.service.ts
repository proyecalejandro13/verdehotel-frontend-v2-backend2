import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ServiciosService {
  // Ajusta aquí si tu backend usa otro path
  private base = 'http://localhost:8091/api/servicio'; // coincide con ServicioController
  constructor(private http: HttpClient) {}

  // lista -> GET /api/servicio/lista
  getAll(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/lista`);
  }

  // get por id -> GET /api/servicio/{id}
  getOne(id: number) {
    return this.http.get<any>(`${this.base}/${id}`);
  }

  create(s: any) { return this.http.post(`${this.base}/registra`, s); }
  update(s: any) { return this.http.put(`${this.base}/actualiza`, s); }
  delete(id: number) { return this.http.delete(`${this.base}/elimina/${id}`); }
}