import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { CineCreacionDTO, CineDTO } from '../cines';

@Component({
  selector: 'app-formulario-cines',
  imports: [MatButtonModule, RouterLink, MatFormFieldModule, ReactiveFormsModule, MatInputModule],
  templateUrl: './formulario-cines.component.html',
  styleUrl: './formulario-cines.component.css'
})
export class FormularioCinesComponent implements OnInit{
  ngOnInit(): void {
    if(this.modelo !== undefined)
      this.form.patchValue(this.modelo);
  }
  private formBuilder = inject(FormBuilder);

  @Input()
  modelo?: CineDTO;

  @Output() posteoFormulario = new EventEmitter<CineCreacionDTO>();

  form = this.formBuilder.group({
    nombre: ['',{validators: [Validators.required]}]
  });

  obtenerErrorCampoNombre(){
    let campo = this.form.controls.nombre;

    if(campo.hasError('required')){
      return 'El campo Nombre es requerido';
    }
    return '';
  }

  guardarCambios(){
    if(!this.form.valid){
      return;
    }

    const cine = this.form.value as CineCreacionDTO;
    this.posteoFormulario.emit(cine);
  }
}
