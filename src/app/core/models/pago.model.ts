export interface Pago {
  id: string;
  monto: number;
  metodo: 'EFECTIVO' | 'TARJETA' | 'TRANSFERENCIA' | 'YAPE' | 'PLIN';
  estado: 'PENDIENTE' | 'PAGADO' | 'PARCIAL' | 'ANULADO';
  referencia: string | null;
  fechaPago: string;
  registradoPor: string | null;
}
