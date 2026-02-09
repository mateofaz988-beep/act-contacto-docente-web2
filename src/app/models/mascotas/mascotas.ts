export interface Mascotas {
    id: number;
    nombre: string;
    especie: string;
    historial: string;
    imagen: string;  // <--- CAMBIO: Antes era 'icono'
    prioridad: 'Alta' | 'Media' | 'Baja';
}