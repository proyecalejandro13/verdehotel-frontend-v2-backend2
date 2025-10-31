import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HotelesService } from './hoteles.service';

@Component({
  selector: 'app-hotel-detalle',
  templateUrl: './hotel-detalle.component.html',
  styleUrls: ['./hotel-detalle.component.css']
})
export class HotelDetalleComponent implements OnInit {
  hotel: any;
  errorMsg = '';

  constructor(
    private route: ActivatedRoute,
    private hotelesService: HotelesService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.hotelesService.getOne(id).subscribe({
        next: (data) => {
          this.hotel = data;
          console.log('Hotel cargado:', data);
        },
        error: (err) => {
          console.error('Error cargando hotel:', err);
          this.errorMsg = 'No se pudo cargar la información del hotel.';
        }
      });
    }
  }
}
