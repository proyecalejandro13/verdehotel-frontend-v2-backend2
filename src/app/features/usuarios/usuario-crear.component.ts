import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UsuarioService } from '../usuarios/usuario.service';

@Component({
  selector: 'app-usuario-crear',
  templateUrl: './usuario-crear.component.html',
  styleUrls: ['./usuario-crear.component.css']
})
export class UsuarioCrearComponent {

  usuario = { username: '', password: '', role: 'USER' };

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) {}

  guardarUsuario(): void {
    if (!this.usuario.username || !this.usuario.password) {
      alert('Completa todos los campos');
      return;
    }

    this.usuarioService.crearUsuario(this.usuario).subscribe({
      next: () => {
        alert('Usuario creado exitosamente');
        this.router.navigate(['/usuarios']);
      },
      error: (err) => {
        console.error('Error al crear usuario', err);
      }
    });
  }
}
