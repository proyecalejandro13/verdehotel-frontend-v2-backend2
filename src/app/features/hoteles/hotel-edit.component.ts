import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HotelesService } from './hoteles.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-hotel-edit',
  templateUrl: './hotel-edit.component.html',
  styleUrls: ['./hotel-edit.component.css']
})
export class HotelEditComponent implements OnInit {
  hotel: any = {};

  constructor(
    private route: ActivatedRoute,
    private svc: HotelesService,
    private router: Router,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.svc.getOne(id).subscribe(data => this.hotel = data);
  }

  actualizar() {
this.svc.update(this.hotel.id, this.hotel).subscribe({
  next: () => {
    this.snack.open('Hotel actualizado correctamente ✅', 'Cerrar', { duration: 2000 });
    this.router.navigate(['/hoteles']);
  },
  error: err => {
    console.error('Error al actualizar el hotel:', err);
    this.snack.open('Error al actualizar el hotel ❌', 'Cerrar', { duration: 2000 });
  }
});

}

}
