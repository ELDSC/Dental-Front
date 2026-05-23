export interface Boleta {
  id: string;
  serie: string | null;
  numero: string | null;
  estado: 'PENDIENTE' | 'APROBADO' | 'COMPLETADO' | 'CANCELADO';
  fechaEmision: string;
  fechaVencimiento: string | null;
  clienteId: string;
  clienteNombre: string;
  emitidoPor: string | null;
  detalles: DetalleBoletaItem[];
  total: number;
  creadoEn: string;
}

export interface DetalleBoletaItem {
  id: string;
  servicioId: string;
  servicioNombre: string;
  numeroPieza: number | null;
  cantidad: number;
  precioUnitario: number;
  descuento: number;
  subtotal: number;
}
