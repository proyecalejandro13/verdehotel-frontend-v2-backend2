import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UsuarioService } from '../usuarios/usuario.service';

@Component({
  selector: 'app-usuario-editar',
  templateUrl: './usuario-editar.component.html',
  styleUrls: ['./usuario-editar.component.css']
})
export class UsuarioEditarComponent implements OnInit {

  usuario: any = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private usuarioService: UsuarioService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.usuarioService.obtenerUsuarioPorId(id).subscribe({
      next: (data) => this.usuario = { ...data, password: '' },
      error: (err) => console.error('Error al cargar usuario', err)
    });
  }

  actualizarUsuario(): void {
    this.usuarioService.actualizarUsuario(this.usuario.id, this.usuario).subscribe({
      next: () => {
        alert('Usuario actualizado correctamente');
        this.router.navigate(['/usuarios']);
      },
      error: (err) => console.error('Error al actualizar usuario', err)
    });
  }
}
