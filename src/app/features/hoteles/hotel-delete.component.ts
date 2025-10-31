import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HotelesService } from './hoteles.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-hotel-delete',
  templateUrl: './hotel-delete.component.html',
  styleUrls: ['./hotel-delete.component.css']
})
export class HotelDeleteComponent implements OnInit {
  hotel: any;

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

  eliminar() {
    this.svc.delete(this.hotel.id).subscribe(() => {
      this.snack.open('Hotel eliminado correctamente 🗑️', 'Cerrar', { duration: 2000 });
      this.router.navigate(['/hoteles']);
    });
  }
}
