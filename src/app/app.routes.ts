import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Redirige raíz a pacientes
  { path: '', redirectTo: 'pacientes', pathMatch: 'full' },

  // Auth (sin layout principal)
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },

  // App principal (con layout: topbar + sidebar global)
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'pacientes',
        loadChildren: () =>
          import('./features/pacientes/pacientes.routes').then(m => m.PACIENTES_ROUTES)
      },
      {
        path: 'servicios',
        loadChildren: () =>
          import('./features/servicios/servicios.routes').then(m => m.serviciosRoutes)
      },
      {
        path: 'configuracion',
        loadComponent: () =>
          import('./features/configuracion/pages/configuracion/configuracion.component').then(m => m.ConfiguracionComponent)
      }
    ]
  },

  // Wildcard
  { path: '**', redirectTo: 'pacientes' }
];
