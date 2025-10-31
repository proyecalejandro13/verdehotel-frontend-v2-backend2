import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReservasService {
  private apiUrl = 'http://localhost:8091/api/reserva';

  constructor(private http: HttpClient) {}

  // 🟣 Obtener todas las reservas
  listarReservas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/lista`);
  }

  // 🟢 Obtener reservas por usuario
   getByUsuario(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${id}`);
  }

  // 🟠 Registrar una nueva reserva
  create(reserva: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/registra`, reserva);
  }

  // 🟡 Actualizar una reserva existente
  update(reserva: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/actualiza`, reserva);
  }

  // 🔴 Eliminar una reserva por ID
  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/elimina/${id}`);
  }
}

