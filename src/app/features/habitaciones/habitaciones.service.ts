import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HabitacionesService {
  private apiUrl = 'http://localhost:8091/api/habitacion/lista';

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  create(habitacion: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/registra}`, habitacion);
  }

  update(id: number, habitacion: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/actualiza/${id}`, habitacion);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/elimina/${id}`);
  }
}
