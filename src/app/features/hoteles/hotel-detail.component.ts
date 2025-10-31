import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HotelesService } from './hoteles.service';

@Component({
  selector: 'app-hotel-detalle',
  template: `
  <div *ngIf="hotel" class="contenedor">
    <h2>{{ hotel.nombre }}</h2>

    <p>
      <mat-icon color="primary">--</mat-icon>
      <strong>Ubicación:</strong> {{ hotel.direccion }}, {{ hotel.ciudad }}
    </p>
    <p>
      <mat-icon color="warn">--</mat-icon>
      <strong>Estrellas:</strong> {{ hotel.estrellas }} estrellas
    </p>
    <p>
      <mat-icon color="accent">--</mat-icon>
      <strong>Precio promedio:</strong> {{ hotel.precio | currency:'PEN' }}
    </p>

    <hr>

    <h3>🏠 Habitaciones</h3>
    <div *ngIf="hotel.habitaciones?.length; else noHab">
      <ul>
        <li *ngFor="let hab of hotel.habitaciones">
          <strong>N°{{hab.numero}}</strong> - {{hab.tipo}} - S/{{hab.precio}}
          <span class="estado">
            <span
              class="bola"
              [ngClass]="hab.disponible ? '🟢' : '🔴'"
            ></span>
            {{ hab.disponible ? 'Disponible' : 'Ocupada' }}
          </span>
        </li>
      </ul>
    </div>
    <ng-template #noHab><p>No hay habitaciones registradas.</p></ng-template>

    <hr>

    <h3>🛎️ Servicios</h3>
    <div *ngIf="hotel.servicios?.length; else noServ">
      <ul>
        <li *ngFor="let s of hotel.servicios">
          <mat-icon color="accent">--</mat-icon>
          {{ s.nombre }} - {{ s.descripcion }}
        </li>
      </ul>
    </div>
    <ng-template #noServ><p>No hay servicios disponibles.</p></ng-template>

    <div class="acciones">
      <button mat-raised-button color="primary" routerLink="/hoteles">
        <mat-icon>--</mat-icon> Volver
      </button>
    </div>
  </div>
  `,
  styles: [`
    .contenedor {
      padding: 24px;
      background-color: #f8fff5;
      border-radius: 8px;
      max-width: 800px;
      margin: auto;
    }
    h2 {
      color: #2f6b2f;
      margin-bottom: 16px;
    }
    p {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #333;
      font-size: 16px;
      margin: 6px 0;
    }
    hr {
      margin: 16px 0;
      border: none;
      border-top: 1px solid #ccc;
    }
    ul {
      list-style: none;
      padding: 0;
    }
    li {
      padding: 6px 0;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .estado {
      margin-left: 8px;
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 500;
    }
    .bola {
      display: inline-block;
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }
    .verde {
      background-color: #00c853;
    }
    .roja {
      background-color: #d50000;
    }
    .acciones {
      margin-top: 24px;
      text-align: right;
    }
  `]
})
export class HotelDetailComponent implements OnInit {
  hotel: any;

  constructor(
    private route: ActivatedRoute,
    private svc: HotelesService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.svc.getOne(+id).subscribe(data => this.hotel = data);
    }
  }
}
