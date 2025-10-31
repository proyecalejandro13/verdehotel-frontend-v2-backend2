import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PagoService {
  private baseUrl = 'http://localhost:8091/api/pago';

  constructor(private http: HttpClient) {}

  listarPagos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listaDTO`);
  }
}
