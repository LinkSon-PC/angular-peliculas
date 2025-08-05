import { Component, Input, numberAttribute } from '@angular/core';
import { FormularioCinesComponent } from "../formulario-cines/formulario-cines.component";
import { CineCreacionDTO, CineDTO } from '../cines';

@Component({
  selector: 'app-editar-cine',
  imports: [FormularioCinesComponent],
  templateUrl: './editar-cine.component.html',
  styleUrl: './editar-cine.component.css'
})
export class EditarCineComponent {
  @Input({transform: numberAttribute})
  id!:number;

  cine: CineDTO = {id:2, nombre: "Cinepolis", latitud: 14.588461552101474, longitud: -90.55164894463778};

  guardarCambios(cine: CineCreacionDTO){
    console.log('Editando cine', cine);
  }
}
