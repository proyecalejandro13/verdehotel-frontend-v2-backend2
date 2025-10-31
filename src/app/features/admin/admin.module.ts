import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Angular Material
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

// Componentes del admin
import { AdminHomeComponent } from './admin-home.component';
import { HotelesAdminComponent } from './hoteles-admin.component';
import { HabitacionesAdminComponent } from './habitaciones-admin.component';

// Componentes compartidos
import { HotelDialogComponent } from '../hoteles/hotel-dialog.component';
import { ConfirmDialogComponent } from '../hoteles/confirm-dialog.component';

// Servicios
import { HotelesService } from '../hoteles/hoteles.service';
import { HabitacionesService } from '../habitaciones/habitaciones.service';

// ✅ Importar el módulo de hoteles (ya contiene HotelDetailComponent)
import { HotelesModule } from '../hoteles/hoteles.module';

@NgModule({
  declarations: [
    AdminHomeComponent,
    HotelesAdminComponent,
    HabitacionesAdminComponent,
    HotelDialogComponent,
    ConfirmDialogComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HotelesModule, // 👈 Ahora tienes acceso a HotelDetailComponent aquí
    RouterModule.forChild([
      { path: '', component: AdminHomeComponent },
      { path: 'hoteles', component: HotelesAdminComponent },
      { path: 'habitaciones', component: HabitacionesAdminComponent }
    ]),

    // Material
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule
  ],
  providers: [HotelesService, HabitacionesService]
})
export class AdminModule {}

