import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ArchivosService {

  private readonly API = environment.apiUrl;

  constructor(private http: HttpClient) {}

  listar(clienteId: string, categoria?: string): Observable<any[]> {
    const params: any = {};
    if (categoria) params['categoria'] = categoria;
    return this.http.get<any[]>(`${this.API}/clientes/${clienteId}/files`, { params });
  }

  subir(clienteId: string, file: File, categoria: string, notas?: string): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('categoria', categoria);
    if (notas) formData.append('notas', notas);
    return this.http.post<any>(`${this.API}/clientes/${clienteId}/files`, formData);
  }

  eliminar(archivoId: string): Observable<void> {
    return this.http.delete<void>(`${this.API}/files/${archivoId}`);
  }
}
