import { Routes } from '@angular/router';

export const serviciosRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/lista-servicios/lista-servicios.component').then(m => m.ListaServiciosComponent)
  }
];
