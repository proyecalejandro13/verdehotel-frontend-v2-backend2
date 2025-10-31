import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private baseUrl = 'http://localhost:8091/api/usuario';

  constructor(private http: HttpClient) {}

  listarUsuarios(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/lista`);
  }

  crearUsuario(usuario: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/registra`, usuario);
  }

  actualizarUsuario(id: number, usuario: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/actualiza`, usuario);
  }
obtenerUsuarioPorId(id: number): Observable<any> {
  return this.http.get<any>(`${this.baseUrl}/${id}`);
}
  eliminarUsuario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/elimina/${id}`);
  }
}
