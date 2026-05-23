import { Routes } from '@angular/router';

export const PACIENTES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/lista-pacientes/lista-pacientes.component')
        .then(m => m.ListaPacientesComponent)
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/perfil-paciente/perfil-paciente.component')
        .then(m => m.PerfilPacienteComponent),
    children: [
      { path: '', redirectTo: 'filiacion', pathMatch: 'full' },
      {
        path: 'filiacion',
        loadComponent: () =>
          import('../filiacion/components/datos-personales/datos-personales.component')
            .then(m => m.DatosPersonalesComponent)
      },
      {
        path: 'historia',
        loadComponent: () =>
          import('../historia-clinica/components/lista-historias/lista-historias.component')
            .then(m => m.ListaHistoriasComponent)
      },
      {
        path: 'periodontograma',
        loadComponent: () =>
          import('../periodontograma/components/odontograma-svg/odontograma-svg.component')
            .then(m => m.OdontogramaSvgComponent)
      },
      {
        path: 'estado-cuenta',
        loadComponent: () =>
          import('../estado-cuenta/components/resumen-cuenta/resumen-cuenta.component')
            .then(m => m.ResumenCuentaComponent)
      },
      {
        path: 'archivos',
        loadComponent: () =>
          import('../archivos/components/galeria-archivos/galeria-archivos.component')
            .then(m => m.GaleriaArchivosComponent)
      }
    ]
  }
];
