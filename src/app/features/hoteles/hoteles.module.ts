import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';

// Componentes
import { HotelListComponent } from './hoteles-list.component';
import { HotelDetalleComponent } from './hotel-detalle.component';
import { HotelAddComponent } from './hotel-add.component';
import { HotelEditComponent } from './hotel-edit.component';
import { HotelDeleteComponent } from './hotel-delete.component';

// Rutas
import { RouterModule as HotelesRouter, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', component: HotelListComponent },
  { path: 'agregar', component: HotelAddComponent },
  { path: 'editar/:id', component: HotelEditComponent },
  { path: 'eliminar/:id', component: HotelDeleteComponent },
  { path: ':id', component: HotelDetalleComponent }
];

@NgModule({
  declarations: [
    HotelListComponent,
    HotelDetalleComponent,
    HotelAddComponent,
    HotelEditComponent,
    HotelDeleteComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    HotelesRouter.forChild(routes),

    // Angular Material
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatSnackBarModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule
  ]
})
export class HotelesModule { }
