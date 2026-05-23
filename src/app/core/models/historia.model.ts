export interface Historia {
  id: string;
  clienteId: string;
  cedeNombre: string;
  doctorNombre: string | null;
  nombre: string | null;
  fechaInicio: string;
  fechaFin: string | null;
  notas: string | null;
  activo: boolean;
  creadoEn: string;
}
