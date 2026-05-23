import { Routes } from '@angular/router';

export const estadoCuentaRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/resumen-cuenta/resumen-cuenta.component').then(m => m.ResumenCuentaComponent)
  }
];
