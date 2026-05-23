import { Routes } from '@angular/router';

export const periodontogramaRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/odontograma-svg/odontograma-svg.component').then(m => m.OdontogramaSvgComponent)
  }
];
