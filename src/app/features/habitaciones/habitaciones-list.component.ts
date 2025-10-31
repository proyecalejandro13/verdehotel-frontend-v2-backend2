import { Component, OnInit } from '@angular/core';
import { HabitacionesService } from './habitaciones.service';
import { MatDialog } from '@angular/material/dialog';
import { ReservaFormComponent } from './reserva-form.component';
import { HabitacionDetalleComponent } from './habitacion-detalle.component';

@Component({
  selector: 'app-habitaciones-list',
  template: `
  <div class="contenedor">
    <h2 class="titulo">🏨 Habitaciones Disponibles</h2>

    <div class="grid">
      <mat-card *ngFor="let r of habitaciones" class="card">
        <mat-card-header>
          <mat-card-title>Habitación {{r.numero}}</mat-card-title>
          <mat-card-subtitle>{{r.tipo}}</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <p>
            <mat-icon color="primary">attach_money</mat-icon>
            Precio:
            <strong>{{r.precio | currency:'PEN':'symbol':'1.2-2'}}</strong>
          </p>
          <p>
            <mat-icon [color]="r.disponible ? 'accent' : 'warn'">
              {{ r.disponible ? 'check_circle' : 'cancel' }}
            </mat-icon>
            {{ r.disponible ? 'Disponible' : 'Ocupada' }}
          </p>
          <p>
            <mat-icon>hotel</mat-icon>
            Hotel:
            <strong>{{r.hotelNombre || 'Sin hotel'}}</strong>
          </p>
          <p>
            <mat-icon>description</mat-icon>
            Descripción: {{r.descripcion || 'Sin descripción'}}
          </p>
        </mat-card-content>

        <mat-card-actions align="end">
          <button mat-stroked-button color="primary" (click)="verDetalle(r)">
            Detalles
          </button>
          <button mat-raised-button color="accent" [disabled]="!r.disponible" (click)="reservar(r)">
            Reservar
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  </div>
  `,
  styles: [`
    .contenedor { padding: 24px; text-align: center; background: #fafce8; }
    .titulo { font-weight: bold; color: #2f6b2f; margin-bottom: 20px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; justify-content: center; }
    .card { border-radius: 16px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); background: white; }
    button { border-radius: 18px; margin: 4px; }
  `]
})
export class HabitacionesListComponent implements OnInit {
  habitaciones: any[] = [];

  constructor(
    private svc: HabitacionesService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.svc.getAll().subscribe(r => this.habitaciones = r);
  }

  verDetalle(h: any) {
    this.dialog.open(HabitacionDetalleComponent, {
      width: '420px',
      data: h
    });
  }

  reservar(h: any) {
    this.dialog.open(ReservaFormComponent, {
      width: '600px',
      data: h
    });
  }
}
