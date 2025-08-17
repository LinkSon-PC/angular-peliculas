import { Component, inject, Input, numberAttribute, OnInit } from '@angular/core';
import { CargandoComponent } from "../../compartidos/componentes/cargando/cargando.component";
import { PeliculaDTO } from '../peliculas';
import { PeliculasService } from '../peliculas.service';
import { MatChipsModule } from "@angular/material/chips";
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Coordenada } from '../../compartidos/componentes/mapa/Coordenada';
import { MapaComponent } from "../../compartidos/componentes/mapa/mapa.component";
import { RatingService } from '../../rating/rating.service';
import { SeguridadService } from '../../seguridad/seguridad.service';
import Swal from 'sweetalert2';
import { RatingComponent } from "../../compartidos/componentes/rating/rating.component";
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-detalle-peliculas',
  imports: [CargandoComponent, MatChipsModule, RouterLink, MapaComponent, RatingComponent, DecimalPipe],
  templateUrl: './detalle-peliculas.component.html',
  styleUrl: './detalle-peliculas.component.css'
})
export class DetallePeliculasComponent implements OnInit{

  @Input({transform: numberAttribute})
  id!:number;

  private peliculasService = inject(PeliculasService);
  private seguridadService = inject(SeguridadService);
  private ratingService = inject(RatingService);
  pelicula!: PeliculaDTO;
  sanitizer = inject(DomSanitizer);
  trailerURL!: SafeResourceUrl;
  coordenadas: Coordenada[] = [];
  
  ngOnInit(): void {
    this.peliculasService.obtenerPorId(this.id).subscribe(pelicula => {
      pelicula.fechaLanzamiento = new Date(pelicula.fechaLanzamiento);
      this.pelicula = pelicula;
      this.trailerURL = this.generarURLYoutubeEmbed(this.pelicula.trailer);

      this.coordenadas = pelicula.cines!.map(cine => {
        return <Coordenada>{latitud: cine.latitud, longitud: cine.longitud, texto: cine.nombre};
      })
    });
  }

  generarURLYoutubeEmbed(url:string): SafeResourceUrl|string {
    if(!url){
      return '';
    }

    var videoId = url.split('v=')[1];
    var posicionAmpersand = videoId.indexOf('&');
    if(posicionAmpersand !== -1){
      videoId = videoId.substring(0,posicionAmpersand);
    }

    return this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${videoId}`);
  }

  puntuar(puntuacion: number){
    if(!this.seguridadService.estaLogueado()){
      Swal.fire("Error","Debes loguearte para poder votar por una pelicula","error");
      return;
    }

    this.ratingService.puntuar(this.id, puntuacion).subscribe(() => {
      Swal.fire("Exitoso","Su voto ha sido recibido","success");
    })
  }
}
