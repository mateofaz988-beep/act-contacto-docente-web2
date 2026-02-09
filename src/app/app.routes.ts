import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home';
import { AcercaComponent } from './features/acerca/acerca';

// 1. ¿ESTÁ ESTA IMPORTACIÓN?
import { ConsultaComponent } from './features/consulta/consulta'; 

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'acerca', component: AcercaComponent },
    
    // 2. ¿ESTÁ ESTA RUTA CONFIGURADA?
    { path: 'consulta', component: ConsultaComponent }
];