import { Component, OnInit } from '@angular/core';
import { UsuarioService } from './usuario.service';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css']
})
export class UsuariosComponent implements OnInit {
  usuarios: any[] = [];
  usuarioSeleccionado: any = {};
  modoEdicion = false;
  loading = true;

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.listarUsuarios();
  }

  listarUsuarios(): void {
    this.usuarioService.listarUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al listar usuarios', err);
        this.loading = false;
      }
    });
  }

  nuevoUsuario(): void {
    this.usuarioSeleccionado = { username: '', password: '', role: 'USER' };
    this.modoEdicion = false;
  }

  editarUsuario(usuario: any): void {
    this.usuarioSeleccionado = { ...usuario, password: '' }; // no mostramos el hash
    this.modoEdicion = true;
  }

  guardarUsuario(): void {
    if (this.modoEdicion) {
      this.usuarioService.actualizarUsuario(this.usuarioSeleccionado.id, this.usuarioSeleccionado).subscribe(() => {
        this.listarUsuarios();
        this.usuarioSeleccionado = {};
        this.modoEdicion = false;
      });
    } else {
      this.usuarioService.crearUsuario(this.usuarioSeleccionado).subscribe(() => {
        this.listarUsuarios();
        this.usuarioSeleccionado = {};
      });
    }
  }

  eliminarUsuario(id: number): void {
    if (confirm('¿Seguro que deseas eliminar este usuario?')) {
      this.usuarioService.eliminarUsuario(id).subscribe(() => {
        this.listarUsuarios();
      });
    }
  }
}
