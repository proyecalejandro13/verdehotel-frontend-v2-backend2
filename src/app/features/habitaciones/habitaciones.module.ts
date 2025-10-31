import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';

import { HabitacionesListComponent } from './habitaciones-list.component';
import { HabitacionDetalleComponent } from './habitacion-detalle.component';
import { HabitacionesService } from './habitaciones.service';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ReservaFormComponent } from './reserva-form.component';
@NgModule({
  declarations: [
    HabitacionesListComponent,
    HabitacionDetalleComponent,
    ReservaFormComponent],
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatCardModule,
    MatListModule,
    MatIconModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    RouterModule.forChild([
      { path: '', component: HabitacionesListComponent }
    ])
  ],
  providers: [HabitacionesService]
})
export class HabitacionesModule {}
