import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-home',
  template: `
    <h2>Panel de Administración</h2>
    <nav>
      <a routerLink="hoteles">🏨 Gestionar Hoteles</a> |
      <a routerLink="habitaciones">🛏️ Gestionar Habitaciones</a>
    </nav>
    <router-outlet></router-outlet>
  `,
  styles: [`
    nav a {
      margin-right: 12px;
      text-decoration: none;
      font-weight: bold;
    }
  `]
})
export class AdminHomeComponent {}


