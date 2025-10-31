import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';

import { ImagenesHotelComponent } from './imagenes-hotel.component';
import { ImagenService } from '../imagen-hotel/imagen.service';

const routes: Routes = [
  { path: '', component: ImagenesHotelComponent } // 👈 ruta principal del módulo
];

@NgModule({
  declarations: [
    ImagenesHotelComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    RouterModule.forChild(routes) // 👈 importa rutas locales
  ],
  exports: [
    ImagenesHotelComponent
  ],
  providers: [
    ImagenService
  ]
})
export class ImagenesHotelModule { }

