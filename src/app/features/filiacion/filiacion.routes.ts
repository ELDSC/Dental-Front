import { Routes } from '@angular/router';

export const filiacionRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/datos-personales/datos-personales.component').then(m => m.DatosPersonalesComponent)
  }
];
