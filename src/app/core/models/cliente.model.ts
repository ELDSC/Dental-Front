export interface Familiar {
  id?: string;
  nombres: string;
  apellidos: string;
  tipoDocumento: string;
  documento: string | null;
  telefono: string | null;
  telefonoCompleto: string | null;
  email: string | null;
  relacion: string;
  esApoderado: boolean;
}

export interface Cliente {
  id: string;
  codigo: string;             // CLI-0001
  nombres: string;
  apellidos: string;
  nombreCompleto: string;
  dni: string | null;
  fechaNacimiento: string | null;
  telefono: string | null;
  email: string | null;
  direccion: string | null;
  tipoAfiliacion: string | null;
  numeroAfiliacion: string | null;
  nombreAfiliacion: string | null;
  sexo: string | null;        // Hombre, Mujer, Otro
  ocupacion: string | null;
  notas: string | null;
  etiquetas?: string[];
  familiares?: Familiar[];
  activo: boolean;
  creadoEn: string;
  actualizadoEn: string;
}

export interface ClienteSummary {
  id: string;
  codigo: string;
  nombreCompleto: string;
  dni: string | null;
  telefono: string | null;
  notas: string | null;        // comentario visible en la tabla
  etiquetas?: string[];
}

export interface CrearClienteRequest {
  nombres: string;
  apellidos: string;
  dni?: string;
  telefono?: string;
  email?: string;
  fechaNacimiento?: string;
  sexo?: string;
  tipoAfiliacion?: string;
  numeroAfiliacion?: string;
  nombreAfiliacion?: string;
  notas?: string;
  etiquetas?: string[];
  familiares?: Familiar[];
}
