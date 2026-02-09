import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mascotas } from '../../models/mascotas/mascotas';

@Component({
  selector: 'app-detalle-mascota',
  standalone: true,
  imports: [CommonModule],
  
  // --- CORRECCIÓN AQUÍ ---
  // Tus archivos tienen una "s" al final (mascotas)
  templateUrl: './detalle-mascotas.html', 
  styleUrl: './detalle-mascotas.css',     
})
export class DetalleMascotaComponent {

  @Input() mascota?: Mascotas;
  @Output() notificarAccion = new EventEmitter<string>();

  avisarIngreso(): void {
    if (this.mascota) {
      this.notificarAccion.emit(
        `📢 El paciente ${this.mascota.nombre} está ingresando al consultorio.`
      );
    }
  }
}