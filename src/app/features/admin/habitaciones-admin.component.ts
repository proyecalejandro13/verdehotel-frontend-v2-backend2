import { Component, OnInit } from '@angular/core';
import { HabitacionesService } from '../habitaciones/habitaciones.service';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({ selector:'app-habitaciones-admin', template:`
<h3>Habitaciones (Admin)</h3>
<button mat-flat-button color="primary" (click)="create()">Crear habitación</button>
<ul class="card"><li *ngFor="let r of habitaciones">{{r.id}} - {{r.numero}} - S/{{r.precio}} <button mat-button (click)='edit(r)'>Editar</button> <button mat-button color="warn" (click)='del(r)'>Eliminar</button></li></ul>
`, styles:[] })
export class HabitacionesAdminComponent implements OnInit{
  habitaciones:any[]=[];
  constructor(private svc:HabitacionesService, private snack:MatSnackBar) {}
  ngOnInit(){ this.load(); }
  load(){ this.svc.getAll().subscribe(r=>this.habitaciones=r); }
  create(){ const numero=prompt('Número'); if(!numero) return; this.svc.create({numero,precio:50}).subscribe(()=>{ this.snack.open('Habitación creada','Cerrar',{duration:2000}); this.load(); }); }
  edit(r:any){ const p=prompt('Nuevo precio',r.precio); if(!p) return; this.svc.update(r.id,{...r,precio:+p}).subscribe(()=>{ this.snack.open('Habitación actualizada','Cerrar',{duration:2000}); this.load(); }); }
  del(r:any){ if(!confirm('Eliminar?')) return; this.svc.delete(r.id).subscribe(()=>{ this.snack.open('Habitación eliminada','Cerrar',{duration:2000}); this.load(); }); }
}
