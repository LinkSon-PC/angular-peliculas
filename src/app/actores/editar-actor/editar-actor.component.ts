import { Component, Input, numberAttribute } from '@angular/core';
import { ActorCreacionDTO, ActorDTO } from '../actores';
import { FormularioActoresComponent } from '../formulario-actores/formulario-actores.component';

@Component({
  selector: 'app-editar-actor',
  imports: [FormularioActoresComponent],
  templateUrl: './editar-actor.component.html',
  styleUrl: './editar-actor.component.css'
})
export class EditarActorComponent {
  @Input({transform: numberAttribute})
  id!:number;

  actor: ActorDTO = {id: 1, nombre: 'Tom Holand', fechaNacimiento: new Date(1991,0,25), foto: "https://ntvb.tmsimg.com/assets/assets/733885_v9_bc.jpg?w=360&h=480"}

  guardarCambios(actor: ActorCreacionDTO){
    console.log('Editando actor ', actor);
  }
}
