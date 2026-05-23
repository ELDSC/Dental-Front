export interface Cita {
  id: string;
  pacienteId: string;
  fechaHora: string;
  duracionMinutos: number;
  motivo: string;
  estado: 'Programada' | 'Confirmada' | 'Cancelada' | 'Realizada';
}
