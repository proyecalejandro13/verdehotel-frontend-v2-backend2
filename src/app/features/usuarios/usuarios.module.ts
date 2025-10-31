import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { UsuariosComponent } from './usuarios.component';
import { UsuarioService } from './usuario.service';
import { UsuarioCrearComponent } from './usuario-crear.component';
import { UsuarioEditarComponent } from './usuario-editar.component';
const routes: Routes = [
  { path: '', component: UsuariosComponent },
  { path: 'crear', component: UsuarioCrearComponent },
  { path: 'editar/:id', component: UsuarioEditarComponent }
];


@NgModule({
  declarations: [
    UsuariosComponent,
    UsuarioCrearComponent, // ✅ Agregalo aquí
    UsuarioEditarComponent 
  ],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    RouterModule.forChild(routes)
  ],
  providers: [UsuarioService]
})
export class UsuariosModule {}