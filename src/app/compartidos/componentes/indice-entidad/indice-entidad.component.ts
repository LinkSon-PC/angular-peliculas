import { Component, inject, Input } from '@angular/core';
import { PaginacionDTO } from '../../modelos/PaginacionDTO';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { HttpResponse } from '@angular/common/http';
import { SERVICIO_CRUD_TOKEN } from '../../proveedores/proveedores';
import { ListadoGenericoComponent } from "../listado-generico/listado-generico.component";
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { IServicioCRUD } from '../../interfaces/IServicioCRUD';

@Component({
  selector: 'app-indice-entidad',
  imports: [RouterLink, MatButtonModule, MatTableModule, ListadoGenericoComponent, SweetAlert2Module, MatPaginator],
  templateUrl: './indice-entidad.component.html',
  styleUrl: './indice-entidad.component.css'
})
export class IndiceEntidadComponent<TDTO, TCreacionDTO> {
  @Input({required: true})
  titulo!: string;

  @Input({required: true})
  rutaEditar!: string;

  @Input({required: true})
  rutaCrear!: string;

  @Input()
  columnasAMostrar = ['id','nombre','acciones'];
  
  private servicioCRUD = inject(SERVICIO_CRUD_TOKEN) as IServicioCRUD<TDTO, TCreacionDTO>;

  paginacion: PaginacionDTO = {pagina:1, recordsPorPagina:5};
  cantidadTotalRegistros!: number;
  entidades!: TDTO[];
  
  constructor(){
    this.cargarRegistros();
  }

  cargarRegistros(){
    this.servicioCRUD.obtenerPaginado(this.paginacion)
    .subscribe((respuesta: HttpResponse<TDTO[]>) => {
      this.entidades = respuesta.body as TDTO[];
      const cabecera = respuesta.headers.get('cantidad-total-registros') as string;
      this.cantidadTotalRegistros = parseInt(cabecera, 10);
    });
  }

  actualizarPaginacion(datos: PageEvent){
    this.paginacion = {pagina: datos.pageIndex +1, recordsPorPagina: datos.pageSize};
    this.cargarRegistros();
  }

  borrar(id:number){
    this.servicioCRUD.borrar(id)
    .subscribe(() => {
      this.paginacion.pagina = 1;
      this.cargarRegistros();
    })
  }

  primeraLetraMayuscula(valor:string){
    if(!valor) return valor;
    return valor.charAt(0).toUpperCase() + valor.slice(1);
  }
}
