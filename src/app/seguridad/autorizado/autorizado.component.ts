import { Component, inject, Input } from '@angular/core';
import { SeguridadService } from '../seguridad.service';

@Component({
  selector: 'app-autorizado',
  imports: [],
  templateUrl: './autorizado.component.html',
  styleUrl: './autorizado.component.css'
})
export class AutorizadoComponent {
  private seguridadService = inject(SeguridadService);

  @Input()
  rol?: string;

  estAutorizadO(): boolean{
    if(this.rol){
      return this.seguridadService.obtenerRol() === this.rol;
    }
    return this.seguridadService.estaLogueado();
  }
}
