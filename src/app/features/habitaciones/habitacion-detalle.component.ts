import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-habitacion-detalle',
  template: `
  <h2 mat-dialog-title class="titulo">
    🏨 Habitación {{data.numero}}
  </h2>

  <mat-dialog-content class="contenido">
    <mat-list>

      <div matListItem>
        <mat-icon matListItemIcon>meeting_room</mat-icon>
        <div matListItemTitle>Tipo</div>
        <div matListItemLine>{{data.tipo}}</div>
      </div>

      <div matListItem>
        <mat-icon matListItemIcon>payments</mat-icon>
        <div matListItemTitle>Precio</div>
        <div matListItemLine>{{data.precio | currency:'PEN':'symbol':'1.2-2'}}</div>
      </div>

      <div matListItem>
        <mat-icon matListItemIcon>hotel</mat-icon>
        <div matListItemTitle>Hotel</div>
        <div matListItemLine>{{data.hotelNombre || 'Sin hotel'}}</div>
      </div>

      <div matListItem>
        <mat-icon matListItemIcon>description</mat-icon>
        <div matListItemTitle>Descripción</div>
        <div matListItemLine>{{data.descripcion || 'Sin descripción'}}</div>
      </div>

    </mat-list>
  </mat-dialog-content>

  <mat-dialog-actions align="end">
    <button mat-raised-button color="primary" mat-dialog-close>
      Cerrar
    </button>
  </mat-dialog-actions>
  `,
  styles: [`
    .titulo {
      font-size: 22px;
      text-align: center;
      font-weight: bold;
    }
    .contenido {
      min-width: 380px;
      padding-top: 10px;
    }
    [matListItem] {
      margin: 6px 0;
    }
    mat-icon {
      margin-right: 8px;
    }
  `]
})
export class HabitacionDetalleComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}
}

