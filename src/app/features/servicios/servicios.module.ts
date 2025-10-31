import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ServiciosListComponent } from './servicios-list.component';
import { ServiciosService } from './servicios.service';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [ServiciosListComponent],
  imports: [
    CommonModule,
    HttpClientModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatIconModule,
    RouterModule.forChild([{ path: '', component: ServiciosListComponent }])
  ],
  providers: [ServiciosService]
})
export class ServiciosModule {}
