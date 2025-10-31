import { Component, OnInit } from '@angular/core';
import { PagoService } from '../pagos/pago.service';

@Component({
  selector: 'app-pagos',
  templateUrl: './pagos.component.html',
  styleUrls: ['./pagos.component.css']
})
export class PagosComponent implements OnInit {
  pagos: any[] = [];
  loading = true;

  constructor(private pagoService: PagoService) {}

  ngOnInit(): void {
    this.listarPagos();
  }

  listarPagos(): void {
    this.pagoService.listarPagos().subscribe({
      next: (data) => {
        this.pagos = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al obtener pagos', err);
        this.loading = false;
      }
    });
  }
}
