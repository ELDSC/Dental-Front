import { Routes } from '@angular/router';

export const historiaRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/lista-historias/lista-historias.component').then(m => m.ListaHistoriasComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./components/detalle-historia/detalle-historia.component').then(m => m.DetalleHistoriaComponent)
  }
];
