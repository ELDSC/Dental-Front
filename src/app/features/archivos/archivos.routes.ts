import { Routes } from '@angular/router';

export const archivosRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/galeria-archivos/galeria-archivos.component').then(m => m.GaleriaArchivosComponent)
  }
];
