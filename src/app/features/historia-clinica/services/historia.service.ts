import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Historia } from '../../../core/models/historia.model';

@Injectable({ providedIn: 'root' })
export class HistoriaService {

  private readonly API = environment.apiUrl;

  constructor(private http: HttpClient) {}

  listar(clienteId: string): Observable<Historia[]> {
    return this.http.get<Historia[]>(`${this.API}/clientes/${clienteId}/historias`);
  }

  crear(clienteId: string, req: Partial<Historia>): Observable<Historia> {
    return this.http.post<Historia>(`${this.API}/clientes/${clienteId}/historias`, req);
  }

  cerrar(clienteId: string, historiaId: string): Observable<Historia> {
    return this.http.patch<Historia>(
      `${this.API}/clientes/${clienteId}/historias/${historiaId}/cerrar`, {}
    );
  }
}
