import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
  sub: string;
  roles?: string[];
  role?: string;
  exp?: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:8091/api/auth';

  constructor(private http: HttpClient) {}

  // ✅ Registro
  register(user: { username: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, user);
  }

  // ✅ Login
  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
      tap((res: any) => {
        console.log('🟢 Login exitoso:', res);

        // Guardar accessToken y refreshToken
        if (res?.accessToken) localStorage.setItem('token', res.accessToken);
        if (res?.refreshToken) localStorage.setItem('refreshToken', res.refreshToken);
      })
    );
  }

  // ✅ Guardar usuario actual (opcional)
  setUsuarioActual(usuario: any): void {
    localStorage.setItem('usuario', JSON.stringify(usuario));
  }

  // ✅ Logout
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
  }

  // ✅ Obtener token guardado
  getAccessToken(): string | null {
    return localStorage.getItem('token');
  }

  // ✅ Refrescar token
  refreshToken(): Observable<any> {
    const refreshToken = localStorage.getItem('refreshToken');
    return this.http.post(`${this.apiUrl}/refresh`, { refreshToken });
  }

  // ✅ Saber si está logueado
  isLogged(): boolean {
    const token = this.getAccessToken();
    if (!token) return false;
    try {
      const decoded = jwtDecode<JwtPayload>(token);
      return !!decoded && (!decoded.exp || decoded.exp * 1000 > Date.now());
    } catch {
      return false;
    }
  }

  // ✅ Obtener rol (CORREGIDO)
  getUserRole(): string | null {
    const token = this.getAccessToken();
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));

      // Si viene como array ["ROLE_USER"]
      if (payload.roles && payload.roles.length > 0) {
        return payload.roles[0].replace('ROLE_', '');
      }

      // Si viene como string "ROLE_ADMIN"
      if (payload.role) {
        return payload.role.replace('ROLE_', '');
      }

      return null;
    } catch (e) {
      console.error('Error al decodificar token:', e);
      return null;
    }
  }

  // ✅ Obtener usuario actual
  getUsuarioActual(): { id?: number; username: string; role?: string } | null {
    const token = this.getAccessToken();
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return {
        id: payload.id,
        username: payload.sub,
        role: payload.roles ? payload.roles[0].replace('ROLE_', '') : payload.role?.replace('ROLE_', '')
      };
    } catch (e) {
      console.error('Error al decodificar token:', e);
      return null;
    }
  }
    getUserId(): number | null {
  const token = localStorage.getItem('token');
  if (!token) return null;

  const payload = JSON.parse(atob(token.split('.')[1]));

  return payload.id ?? null;
}


}
