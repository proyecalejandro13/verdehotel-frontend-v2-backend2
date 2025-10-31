import { Component } from '@angular/core';
@Component({ selector:'app-perfil', template:`
<div class="card"><h3>Perfil</h3><p>Usuario: {{username}}</p></div>
` })
export class PerfilComponent{ username = localStorage.getItem('username'); }
