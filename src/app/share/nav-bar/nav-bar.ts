import { Component } from '@angular/core';
// 1. Importamos RouterLink para poder navegar entre páginas
import { RouterLink } from '@angular/router'; 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  // 2. Agregamos RouterLink a los imports del componente
  imports: [CommonModule, RouterLink], 
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css'
})
export class NavBarComponent {
  // Ya no necesitamos @Input de títulos o imágenes si es solo el menú superior.
}