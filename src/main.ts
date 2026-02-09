import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
// IMPORTANTE: Ahora importamos 'AppComponent' (el nombre nuevo)
import { AppComponent } from './app/app'; 

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));