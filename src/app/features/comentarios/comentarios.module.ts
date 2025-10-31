import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ComentariosListComponent } from './comentarios-list.component';
import { ComentariosService } from './comentarios.service';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { HttpClientModule } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';

@NgModule({
  declarations: [ComentariosListComponent],
  imports: [
    CommonModule,
    HttpClientModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatIconModule,
    RouterModule.forChild([{ path: '', component: ComentariosListComponent }])
  ],
  providers: [ComentariosService]
})
export class ComentariosModule {}
