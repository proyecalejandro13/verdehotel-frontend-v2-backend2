// src/app/core/token-refresh.interceptor.ts
import { Injectable } from '@angular/core';
import {
  HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, switchMap, filter, take, finalize } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

@Injectable()
export class TokenRefreshInterceptor implements HttpInterceptor {
  private isRefreshing = false;
  private refreshTokenSubject: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);

  constructor(private auth: AuthService, private router: Router) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // No añadimos token aquí: eso lo hace AuthInterceptor
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401 && !req.url.includes('/api/auth/')) {
          return this.handle401Error(req, next);
        }
        return throwError(() => error);
      })
    );
  }

  private addToken(req: HttpRequest<any>, token: string) {
    return req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }

  private handle401Error(req: HttpRequest<any>, next: HttpHandler) {
    if (!this.isRefreshing) {
      this.isRefreshing = true;
      this.refreshTokenSubject.next(null);

      return this.auth.refreshToken().pipe(
        switchMap((res: any) => {
          const newToken = res?.accessToken;
          if (newToken) {
            localStorage.setItem('accessToken', newToken);
            if (res.refreshToken) localStorage.setItem('refreshToken', res.refreshToken);
            this.refreshTokenSubject.next(newToken);
            return next.handle(this.addToken(req, newToken));
          } else {
            // Refresh no devolvió token -> logout
            this.auth.logout();
            this.router.navigate(['/login']);
            return throwError(() => new Error('No se recibió nuevo token'));
          }
        }),
        catchError(err => {
          // Refresh falló -> logout y redirect
          this.auth.logout();
          this.router.navigate(['/login']);
          return throwError(() => err);
        }),
        finalize(() => { this.isRefreshing = false; })
      );
    } else {
      // Ya se está refrescando: esperamos el token nuevo
      return this.refreshTokenSubject.pipe(
        filter(t => t != null),
        take(1),
        switchMap(token => next.handle(this.addToken(req, token!)))
      );
    }
  }
}
