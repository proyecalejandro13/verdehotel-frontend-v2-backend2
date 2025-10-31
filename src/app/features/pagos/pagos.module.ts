import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { PagosComponent } from './pagos.component';
import { PagoService } from './pago.service';

const routes: Routes = [
  { path: '', component: PagosComponent }
];

@NgModule({
  declarations: [PagosComponent],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    RouterModule.forChild(routes)
  ],
  providers: [PagoService]
})
export class PagosModule {}
