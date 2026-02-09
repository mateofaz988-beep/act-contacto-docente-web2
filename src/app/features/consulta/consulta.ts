import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetalleMascotaComponent } from '../../share/detalle-mascotas/detalle-mascotas';
import { Mascotas } from '../../models/mascotas/mascotas'; 

@Component({
  selector: 'app-consulta',
  standalone: true,
  imports: [CommonModule, DetalleMascotaComponent], // ¡OJO! Aquí NO importamos NavBarComponent
  templateUrl: './consulta.html',
  styleUrl: './consulta.css'
})
export class ConsultaComponent {

  // 1. VARIABLES OBLIGATORIAS
  mensajeActivo: string = '👨‍⚕️ El Dr. Alejandro está disponible.';
  pacienteSeleccionado: Mascotas | null = null;

  // 2. DATOS
  pacientes: Mascotas[] = [
    { 
      id: 1, nombre: 'Ramon', especie: 'Perro', historial: 'Vacunas al día.', 
      imagen: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=200', prioridad: 'Media' 
    },
    { 
      id: 2, nombre: 'Lucky', especie: 'Gato', historial: 'Dolor estomacal.', 
      imagen: 'https://images.unsplash.com/photo-1529778873920-4da4926a7071?auto=format&fit=crop&q=80&w=200', prioridad: 'Alta' 
    }
  ];

  // 3. FUNCIONES
  seleccionarPaciente(paciente: Mascotas) {
    this.pacienteSeleccionado = paciente;
    this.mensajeActivo = `📂 Revisando a ${paciente.nombre}...`;
  }

  procesarAviso(texto: string) {
    alert(texto);
  }
}