import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HotelesService } from '../hoteles/hoteles.service';
import { Hotel } from '../hoteles/hotel.model';
import { HotelDialogComponent } from '../hoteles/hotel-dialog.component';
import { ConfirmDialogComponent } from '../hoteles/confirm-dialog.component';
import { HotelDetailComponent } from '../hoteles/hotel-detail.component';

@Component({
  selector: 'app-hoteles-admin',
  template: `
    <div class="crud-container">
      <h2>Gestión de Hoteles</h2>
      <button mat-flat-button color="primary" (click)="openDialog()">➕ Agregar Hotel</button>

      <table mat-table [dataSource]="hoteles" class="mat-elevation-z8">
        <ng-container matColumnDef="id">
          <th mat-header-cell *matHeaderCellDef> ID </th>
          <td mat-cell *matCellDef="let h">{{ h.id }}</td>
        </ng-container>

        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef> Nombre </th>
          <td mat-cell *matCellDef="let h">{{ h.name }}</td>
        </ng-container>

        <ng-container matColumnDef="description">
          <th mat-header-cell *matHeaderCellDef> Descripción </th>
          <td mat-cell *matCellDef="let h">{{ h.description }}</td>
        </ng-container>

        <ng-container matColumnDef="direccion">
          <th mat-header-cell *matHeaderCellDef> Dirección </th>
          <td mat-cell *matCellDef="let h">{{ h.direccion }}</td>
        </ng-container>

        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef> Acciones </th>
          <td mat-cell *matCellDef="let h">
            <button mat-icon-button color="primary" (click)="openDetail(h)">
              <mat-icon>Detalle</mat-icon>
            </button>
            <button mat-icon-button color="accent" (click)="openDialog(h)">
              <mat-icon>Editar</mat-icon>
            </button>
            <button mat-icon-button color="warn" (click)="deleteHotel(h)">
              <mat-icon>Eliminar</mat-icon>
            </button>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="cols"></tr>
        <tr mat-row *matRowDef="let row; columns: cols;"></tr>
      </table>
    </div>
  `,
  styles: [`
    .crud-container { padding: 20px; }
    table { width: 100%; margin-top: 15px; }
    th { text-align: left; }
  `]
})
export class HotelesAdminComponent implements OnInit {
  hoteles: Hotel[] = [];
  cols = ['id', 'name', 'description', 'direccion', 'actions'];

  constructor(
    private service: HotelesService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe({
      next: res => this.hoteles = res,
      error: () => this.snack.open('Error cargando hoteles', 'Cerrar', { duration: 2000 })
    });
  }

openDialog(hotel?: Hotel) {
  const dialogRef = this.dialog.open(HotelDialogComponent, { width: '400px', data: hotel });

  dialogRef.afterClosed().subscribe(result => {
    if (!result) return;

    if (hotel) {
      // ✅ Actualización con los dos parámetros (id y datos)
      this.service.update(hotel.id!, result).subscribe({
        next: () => {
          this.snack.open('Hotel actualizado ✅', 'Cerrar', { duration: 2000 });
          this.load();
        },
        error: (err) => {
          console.error('Error al actualizar el hotel:', err);
          this.snack.open('Error al actualizar el hotel ❌', 'Cerrar', { duration: 2000 });
        }
      });
    } else {
      // ✅ Creación
      this.service.create(result).subscribe({
        next: () => {
          this.snack.open('Hotel creado ✅', 'Cerrar', { duration: 2000 });
          this.load();
        },
        error: () => {
          this.snack.open('Error al crear el hotel ❌', 'Cerrar', { duration: 2000 });
        }
      });
    }
  });
}



  openDetail(hotel: Hotel) {
    this.dialog.open(HotelDetailComponent, { width: '400px', data: hotel });
  }

  deleteHotel(hotel: Hotel) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '300px',
      data: { message: `¿Seguro que deseas eliminar el hotel "${hotel.name}"?` }
    });

    dialogRef.afterClosed().subscribe(confirm => {
      if (confirm) {
        this.service.delete(hotel.id!).subscribe(() => {
          this.snack.open('Hotel eliminado', 'Cerrar', { duration: 2000 });
          this.load();
        });
      }
    });
  }
}
