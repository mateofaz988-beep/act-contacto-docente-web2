import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// 1. IMPORTAMOS LOS COMPONENTES QUE USAS EN EL HTML
// Ajusta las rutas si alguna carpeta tiene nombre diferente en tu proyecto
import { NavBarComponent } from '../../share/nav-bar/nav-bar';
import { HeroComponent } from '../../share/hero/hero';
import { PacientesComponent } from '../../share/pacientes/pacientes';


@Component({
  selector: 'app-home',
  standalone: true,
  // 2. AGREGAMOS LOS COMPONENTES AL ARRAY "IMPORTS"
  // Sin esto, el HTML no reconoce las etiquetas <app-nav-bar>, <app-hero>, etc.
  imports: [
    CommonModule, 
    NavBarComponent, 
    HeroComponent, 
    PacientesComponent
  ], 
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
}