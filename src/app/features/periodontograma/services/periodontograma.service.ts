import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { PeriodontogramaItem } from '../../../core/models/periodontograma.model';

@Injectable({ providedIn: 'root' })
export class PeriodontogramaService {

  private readonly API = environment.apiUrl;

  constructor(private http: HttpClient) {}

  obtener(clienteId: string, historiaId: string): Observable<PeriodontogramaItem[]> {
    return this.http.get<PeriodontogramaItem[]>(
      `${this.API}/clientes/${clienteId}/periodontograma`,
      { params: { historiaId } }
    );
  }

  guardar(clienteId: string, historiaId: string, items: any[]): Observable<PeriodontogramaItem[]> {
    return this.http.put<PeriodontogramaItem[]>(
      `${this.API}/clientes/${clienteId}/periodontograma`,
      items,
      { params: { historiaId } }
    );
  }
}
