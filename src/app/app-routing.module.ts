import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/auth.guard';
import { RoleGuard } from './core/role.guard';

const routes: Routes = [
  { path: '', redirectTo: '/auth/login', pathMatch: 'full' },

  // Módulos principales
  { path: 'hoteles', loadChildren: () => import('./features/hoteles/hoteles.module').then(m => m.HotelesModule) },
  { path: 'habitaciones', loadChildren: () => import('./features/habitaciones/habitaciones.module').then(m => m.HabitacionesModule) },
  { path: 'comentarios', loadChildren: () => import('./features/comentarios/comentarios.module').then(m => m.ComentariosModule) },
{ path: 'servicios', loadChildren: () => import('./features/servicios/servicios.module').then(m => m.ServiciosModule) },
{ path: 'pagos', loadChildren: () => import('./features/pagos/pagos.module').then(m => m.PagosModule) },
{ path: 'usuarios', loadChildren: () => import('./features/usuarios/usuarios.module').then(m => m.UsuariosModule) },
{ path: 'admin/imagenes', loadChildren: () => import('./features/admin/imagenes/imagenes-admin.module').then(m => m.ImagenesAdminModule) },
{ path: 'imagenes', loadChildren: () => import('./features/imagen-hotel/imagenes-hotel.module').then(m => m.ImagenesHotelModule) },




  { path: 'reservas', loadChildren: () => import('./features/reservas/reservas.module').then(m => m.ReservasModule), canActivate: [AuthGuard] },
  { path: 'perfil', loadChildren: () => import('./features/perfil/perfil.module').then(m => m.PerfilModule), canActivate: [AuthGuard] },
  { 
    path: 'admin', 
    loadChildren: () => import('./features/admin/admin.module').then(m => m.AdminModule),
    canActivate: [RoleGuard], 
    data: { role: 'ADMIN' } 
  },

  // Módulo de autenticación (login y registro)
  { path: 'auth', loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule) },

  // Página no encontrada
  { path: '**', redirectTo: '/auth/login' }
];


@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }



