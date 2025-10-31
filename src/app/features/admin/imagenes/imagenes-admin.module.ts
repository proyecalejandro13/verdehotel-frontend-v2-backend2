import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { ImagenesAdminComponent } from './imagenes-admin.component';

const routes: Routes = [
  { path: '', component: ImagenesAdminComponent }
];

@NgModule({
  declarations: [ImagenesAdminComponent],
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes)]
})
export class ImagenesAdminModule { }
