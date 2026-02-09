import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule], // Importante para que funcione el @for
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class FooterComponent {
  
  anio: number = new Date().getFullYear();

  // Tu lista simple de enlaces
  enlaces = [
    { texto: 'Home', link: '#' },
    { texto: 'Acerca', link: '#' },
    { texto: 'Mascotas', link: '#' },
    { texto: 'Contacto', link: '#' },
    { texto: 'Registro', link: '#' },
  ];
}