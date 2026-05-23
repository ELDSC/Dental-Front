export interface Persona {
  id?: string;
  tipoDocumento: string;
  numeroDocumento: string;
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno?: string;
  fechaNacimiento?: string;
  sexo?: string;
  telefono?: string;
  email?: string;
}
