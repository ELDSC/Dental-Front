import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Boleta } from '../../../core/models/boleta.model';
import { Pago } from '../../../core/models/pago.model';

@Injectable({ providedIn: 'root' })
export class EstadoCuentaService {

  private readonly API = environment.apiUrl;

  constructor(private http: HttpClient) {}

  resumen(clienteId: string): Observable<{ totalPresupuestado: number, totalPagado: number, saldo: number }> {
    return this.http.get<any>(`${this.API}/clientes/${clienteId}/account`);
  }

  listarBoletas(clienteId: string): Observable<Boleta[]> {
    return this.http.get<Boleta[]>(`${this.API}/clientes/${clienteId}/boletas`);
  }

  crearBoleta(clienteId: string, req: any): Observable<Boleta> {
    return this.http.post<Boleta>(`${this.API}/clientes/${clienteId}/boletas`, req);
  }

  listarPagos(boletaId: string): Observable<Pago[]> {
    return this.http.get<Pago[]>(`${this.API}/boletas/${boletaId}/pagos`);
  }

  registrarPago(boletaId: string, req: any): Observable<Pago> {
    return this.http.post<Pago>(`${this.API}/boletas/${boletaId}/pagos`, req);
  }
}
