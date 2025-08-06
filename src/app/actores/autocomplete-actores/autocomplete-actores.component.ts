import { Component, Input, ViewChild} from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete'
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule, MatTable } from '@angular/material/table';
import { actorAutoCompleteDTO } from '../actores';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop'

@Component({
  selector: 'app-autocomplete-actores',
  imports: [FormsModule, MatFormFieldModule, ReactiveFormsModule, MatInputModule, MatIconModule, MatTableModule, MatAutocompleteModule,
    DragDropModule
  ],
  templateUrl: './autocomplete-actores.component.html',
  styleUrl: './autocomplete-actores.component.css'
})
export class AutocompleteActoresComponent {
  control = new FormControl('');

  actores: actorAutoCompleteDTO[] = [
    {id:1, nombre:'Tom Holland', personaje:'', foto:'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTgysR6rUJnktN_IzNw78aKrp8hzedR83RrbFCGYUn4VZWLyJrdbS3MZ64wgTXRd3qk31lFS8ENjQirzlak42DZfJkEMrnimdrjlKATug'},
    {id:2, nombre:'Tom Hanks', personaje:'', foto:'https://m.media-amazon.com/images/M/MV5BMTQ2MjMwNDA3Nl5BMl5BanBnXkFtZTcwMTA2NDY3NQ@@._V1_FMjpg_UX1000_.jpg'},
    {id:3, nombre:'Samuel L. Jackson', personaje:'', foto:'https://ca-times.brightspotcdn.com/dims4/default/49b132f/2147483647/strip/true/crop/2048x1152+0+0/resize/1200x675!/quality/75/?url=https%3A%2F%2Fcalifornia-times-brightspot.s3.amazonaws.com%2Fc2%2Ff9%2F7635229409d65f508c014a3a8be6%2Fla-1487361005-kzxrybfvn0-snap-photo'}
  ];

  @Input({required: true})
  actoresSeleccionados: actorAutoCompleteDTO[] = [];

  columnasAMostrar = ['imagen','nombre','personaje','acciones'];

  @ViewChild(MatTable) table!: MatTable<actorAutoCompleteDTO>;

  actorSeleccionado(event: MatAutocompleteSelectedEvent){
    this.actoresSeleccionados.push(event.option.value);
    this.control.patchValue('');

    if(this.table != undefined){
      this.table.renderRows();
    }
  }

  finalizarArrastre(event: CdkDragDrop<any[]>){
    const indicePrevio = this.actoresSeleccionados.findIndex(actor => actor === event.item.data);
    moveItemInArray(this.actoresSeleccionados, indicePrevio, event.currentIndex);
    this.table.renderRows();
  }

  eliminar(actor: actorAutoCompleteDTO){
    const indice = this.actoresSeleccionados.findIndex((a: actorAutoCompleteDTO) => a.id === actor.id);
    this.actoresSeleccionados.splice(indice,1);
    this.table.renderRows();
  }
}
