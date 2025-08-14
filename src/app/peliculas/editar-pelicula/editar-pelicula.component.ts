import { Component, inject, Input, model, numberAttribute, OnInit } from '@angular/core';
import { PeliculaCreacionDTO, PeliculaDTO } from '../peliculas';
import { FormularioPeliculasComponent } from "../formulario-peliculas/formulario-peliculas.component";
import { SelectorMultipleDTO } from '../../compartidos/componentes/selector-multiple/SelectorMultipleModelo';
import { actorAutoCompleteDTO } from '../../actores/actores';
import { PeliculasService } from '../peliculas.service';
import { Router } from '@angular/router';
import { extraerErrores } from '../../compartidos/funciones/extraerErrores';
import { CargandoComponent } from "../../compartidos/componentes/cargando/cargando.component";
import { MostrarErroresComponent } from "../../compartidos/componentes/mostrar-errores/mostrar-errores.component";

@Component({
  selector: 'app-editar-pelicula',
  imports: [FormularioPeliculasComponent, CargandoComponent, MostrarErroresComponent],
  templateUrl: './editar-pelicula.component.html',
  styleUrl: './editar-pelicula.component.css'
})
export class EditarPeliculaComponent implements OnInit{

  ngOnInit(): void {
    this.peliculasService.actualizarGet(this.id).subscribe(modelo => {
      this.pelicula = modelo.pelicula;
      this.actoresSeleccionados = modelo.actores;
      this.cinesNoSeleccionados = modelo.cinesNoSeleccionados.map(cine => {
        return <SelectorMultipleDTO>{llave: cine.id, valor: cine.nombre};
      });
      
      this.cinesSeleccionados = modelo.cinesSeleccionados.map(cine => {
        return <SelectorMultipleDTO>{llave: cine.id, valor: cine.nombre};
      });
      this.generosSeleccionados = modelo.generosSeleccionados.map(genero => {
        return <SelectorMultipleDTO>{llave: genero.id, valor: genero.nombre};
      });
      this.generosNoSeleccionados = modelo.generosNoSeleccionados.map(genero => {
        return <SelectorMultipleDTO>{llave: genero.id, valor: genero.nombre};
      });
    })
  }

  generosSeleccionados!:SelectorMultipleDTO[];
  generosNoSeleccionados!:SelectorMultipleDTO[];
  cinesSeleccionados!:SelectorMultipleDTO[];
  cinesNoSeleccionados!:SelectorMultipleDTO[];

  @Input({transform: numberAttribute})
  id!:number;

  pelicula!: PeliculaDTO;
  actoresSeleccionados!: actorAutoCompleteDTO[];
  errores: string[] = []; 

  private peliculasService = inject(PeliculasService);
  private router = inject(Router);

  guardarCambios(pelicula: PeliculaCreacionDTO){
    this.peliculasService.actualizar(this.id, pelicula).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: err => {
        const errores = extraerErrores(err);
        this.errores = errores;
      }
    })
  }
}
