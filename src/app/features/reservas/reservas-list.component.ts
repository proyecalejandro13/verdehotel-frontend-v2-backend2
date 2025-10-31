import { Component, OnInit } from '@angular/core';
import { ReservasService } from './reservas.service';
import { MatDialog } from '@angular/material/dialog';
import { ReservaCheckoutComponent } from './reserva-checkout.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogRef } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../reservas/confirm-dialog.component';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-reservas-list',
  templateUrl: './reservas-list.component.html',
  styleUrls: ['./reservas-list.component.css']
})
export class ReservasListComponent implements OnInit {
  reservas: any[] = [];
  loading = true;

  constructor(
    private reservasService: ReservasService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.cargarTodasReservas();
  }
nuevaReserva(): void {
    const dialogRef = this.dialog.open(ReservaCheckoutComponent, {
      width: '600px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'ok') {
        this.cargarTodasReservas(); // vuelve a listar
      }
    });
  }

  // 🔹 Cargar todas las reservas
  cargarTodasReservas(): void {
    this.loading = true;
    this.reservasService.listarReservas().subscribe({
      next: data => {
        console.log('📦 Todas las reservas recibidas:', data);
        this.reservas = data;
        this.loading = false;
      },
      error: err => {
        console.error('❌ Error al obtener todas las reservas:', err);
        this.loading = false;
      }
    });
  }

  // 🔹 Nueva reserva
  openCheckout(): void {
    const dialogRef = this.dialog.open(ReservaCheckoutComponent, {
      width: '480px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'ok') {
        this.cargarTodasReservas();
      }
    });
  }

  // 🔹 Editar reserva
editarReserva(reserva: any): void {
    const dialogRef = this.dialog.open(ReservaCheckoutComponent, {
      width: '600px',
      data: reserva  // 👈 pasa la reserva seleccionada
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'ok') {
        this.cargarTodasReservas(); // vuelve a listar
      }
    });
  }


  // 🔹 Descargar factura PDF
  downloadPdf(reserva: any): void {
    const doc = new jsPDF();
    doc.text('Factura de Reserva - VerdeHotel', 14, 15);
    autoTable(doc, {
      head: [['Habitación', 'Tipo', 'Desde', 'Hasta', 'Estado', 'Precio']],
      body: [[
        reserva.habitacion.numero,
        reserva.habitacion.tipo,
        reserva.fechaInicio,
        reserva.fechaFin,
        reserva.estado,
        `${reserva.habitacion.precio} USD`
      ]]
    });
    doc.save(`reserva-${reserva.id}.pdf`);
  }

  // 🔹 Exportar a Excel
  exportExcel(): void {
    const data = this.reservas.map(r => ({
      ID: r.id,
      Habitacion: r.habitacion.numero,
      Tipo: r.habitacion.tipo,
      Fecha_Inicio: r.fechaInicio,
      Fecha_Fin: r.fechaFin,
      Estado: r.estado,
      Precio: r.habitacion.precio
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Reservas');
    XLSX.writeFile(wb, 'mis_reservas.xlsx');
  }

  // 🔹 Cancelar reserva con confirmación elegante
  cancelar(id: number): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: { mensaje: '¿Estás seguro de cancelar esta reserva?' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.reservasService.delete(id).subscribe({
          next: () => {
            this.reservas = this.reservas.filter(r => r.id !== id);
            this.snackBar.open('Reserva cancelada con éxito ✅', 'Cerrar', {
              duration: 3000,
              horizontalPosition: 'right',
              verticalPosition: 'top'
            });
          },
          error: err => {
            console.error('Error al cancelar:', err);
            this.snackBar.open('❌ Error al cancelar la reserva', 'Cerrar', { duration: 3000 });
          }
        });
      }
    });
  }
}
