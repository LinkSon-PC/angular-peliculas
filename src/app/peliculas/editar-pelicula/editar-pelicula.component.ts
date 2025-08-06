import { Component, Input, numberAttribute } from '@angular/core';
import { PeliculaCreacionDTO, PeliculaDTO } from '../peliculas';
import { FormularioPeliculasComponent } from "../formulario-peliculas/formulario-peliculas.component";
import { SelectorMultipleDTO } from '../../compartidos/componentes/selector-multiple/SelectorMultipleModelo';
import { actorAutoCompleteDTO } from '../../actores/actores';

@Component({
  selector: 'app-editar-pelicula',
  imports: [FormularioPeliculasComponent],
  templateUrl: './editar-pelicula.component.html',
  styleUrl: './editar-pelicula.component.css'
})
export class EditarPeliculaComponent {
  generosSeleccionados:SelectorMultipleDTO[] = [
    {llave: 2, valor: 'Acción'}
  ];
  generosNoSeleccionados:SelectorMultipleDTO[] = [
    {llave: 1, valor: 'Drama'},
    {llave: 3, valor: 'Comedia'}
  ];

  cinesSeleccionados:SelectorMultipleDTO[] = [
    {llave: 2, valor: 'CineMark'}
  ];
  cinesNoSeleccionados:SelectorMultipleDTO[] = [
    {llave: 1, valor: 'Cinepolis'},
    {llave: 3, valor: 'CineStar'}
  ];

  @Input({transform: numberAttribute})
  id!:number;

  pelicula?: PeliculaDTO= {id:1, titulo:'Spider-Man', trailer:'ABC', fechaLanzamiento:new Date('2018-07-25'), poster: 'https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg?20240514232832'};
  
  actoresSeleccionados: actorAutoCompleteDTO[] = [
    {id:2, nombre:'Tom Hanks', personaje:'Forrest Gump', foto:'https://m.media-amazon.com/images/M/MV5BMTQ2MjMwNDA3Nl5BMl5BanBnXkFtZTcwMTA2NDY3NQ@@._V1_FMjpg_UX1000_.jpg'}
  ];

  guardarCambios(pelicula: PeliculaCreacionDTO){
    console.log('Editando pelicula', pelicula);
  }
}
