import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Cliente, ClienteSummary, CrearClienteRequest, Familiar } from '../../../core/models/cliente.model';

@Injectable({ providedIn: 'root' })
export class PacientesService {

  private readonly API = `${environment.apiUrl}/clientes`;

  private mockPacientes: ClienteSummary[] = [
    { id: '1', codigo: 'CLI-0001', nombreCompleto: 'Carlos Pérez', dni: '12345678', telefono: '987654321', notas: 'Nuevo paciente', etiquetas: ['VIP'] },
    { id: '2', codigo: 'CLI-0002', nombreCompleto: 'María Gómez', dni: '87654321', telefono: '912345678', notas: null, etiquetas: [] },
  ];

  private mockFamiliares: Record<string, Familiar[]> = {};

  constructor(private http: HttpClient) {}

  listar(q = '', page = 0, size = 20): Observable<{ content: ClienteSummary[], totalElements: number }> {
    const filtrados = q ? this.mockPacientes.filter(p => p.nombreCompleto.toLowerCase().includes(q.toLowerCase())) : this.mockPacientes;
    return of({ content: [...filtrados], totalElements: filtrados.length });
    /*
    const params = new HttpParams().set('q', q).set('page', page).set('size', size);
    return this.http.get<any>(this.API, { params });
    */
  }

  obtener(id: string): Observable<Cliente> {
    const sum = this.mockPacientes.find(p => p.id === id);
    if (!sum) return of(null as any);
    
    const c: Cliente = {
      id: sum.id,
      codigo: sum.codigo,
      nombres: sum.nombreCompleto.split(' ')[0],
      apellidos: sum.nombreCompleto.split(' ').slice(1).join(' '),
      nombreCompleto: sum.nombreCompleto,
      dni: sum.dni,
      telefono: sum.telefono,
      email: sum.nombreCompleto.split(' ')[0].toLowerCase() + '@example.com',
      sexo: 'Hombre',
      fechaNacimiento: '1990-01-01',
      direccion: 'Av. Siempre Viva 742',
      notas: sum.notas,
      etiquetas: sum.etiquetas || [],
      familiares: this.mockFamiliares[sum.id] || [],
      tipoAfiliacion: null,
      numeroAfiliacion: null,
      nombreAfiliacion: null,
      ocupacion: null,
      activo: true,
      creadoEn: new Date().toISOString(),
      actualizadoEn: new Date().toISOString()
    };
    return of(c);
    // return this.http.get<Cliente>(`${this.API}/${id}`);
  }

  crear(req: CrearClienteRequest): Observable<Cliente> {
    const nuevo: ClienteSummary = {
      id: Math.random().toString(),
      codigo: `CLI-000${this.mockPacientes.length + 1}`,
      nombreCompleto: `${req.nombres} ${req.apellidos}`,
      dni: req.dni || null,
      telefono: req.telefono || null,
      notas: req.notas || null,
      etiquetas: req.etiquetas || []
    };
    this.mockPacientes.push(nuevo);
    return of(nuevo as any);
    /* return this.http.post<Cliente>(this.API, req); */
  }

  actualizar(id: string, req: Partial<CrearClienteRequest>): Observable<Cliente> {
    const idx = this.mockPacientes.findIndex(p => p.id === id);
    if (idx !== -1) {
      if (req.nombres || req.apellidos) {
        this.mockPacientes[idx].nombreCompleto = `${req.nombres || ''} ${req.apellidos || ''}`.trim();
      }
      if (req.dni) this.mockPacientes[idx].dni = req.dni;
      if (req.telefono) this.mockPacientes[idx].telefono = req.telefono;
      if (req.notas !== undefined) this.mockPacientes[idx].notas = req.notas || null;
      if (req.etiquetas) this.mockPacientes[idx].etiquetas = req.etiquetas;
      if (req.familiares) this.mockFamiliares[id] = req.familiares;
    }
    return this.obtener(id);
    // return this.http.put<Cliente>(`${this.API}/${id}`, req);
  }

  desactivar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
