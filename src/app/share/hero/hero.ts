import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // Importante para que el botón navegue

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterLink], // Agregamos los imports necesarios
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class HeroComponent {
  
  // DATOS DINÁMICOS (Inputs)
  // Usamos valores por defecto ('') para evitar errores si no se envían
  @Input() titulo: string = '';
  @Input() subtitulo: string = '';
  @Input() descripcion: string = '';
  @Input() imagen: string = '';
  @Input() button: string = 'Ver Más'; // Texto del botón por defecto
}