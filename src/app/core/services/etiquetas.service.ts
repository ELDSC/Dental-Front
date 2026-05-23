import { Injectable, signal } from '@angular/core';

export interface Etiqueta {
  id: string;
  texto: string;
  color: string;
  bg: string;
}

@Injectable({
  providedIn: 'root'
})
export class EtiquetasService {
  private etiquetasSignal = signal<Etiqueta[]>([
    { id: '1', texto: 'Nuevo',      color: '#059669', bg: '#d1fae5' },
    { id: '2', texto: 'VIP',        color: '#7c3aed', bg: '#ede9fe' },
    { id: '3', texto: 'Impuntual',  color: '#dc2626', bg: '#fee2e2' },
    { id: '4', texto: 'Fidelizado', color: '#0369a1', bg: '#dbeafe' },
    { id: '5', texto: 'Referido',   color: '#0891b2', bg: '#e0f2fe' },
    { id: '6', texto: '⭐ Especial', color: '#d97706', bg: '#fef3c7' },
  ]);

  get etiquetas() {
    return this.etiquetasSignal.asReadonly();
  }

  agregar(etiqueta: Omit<Etiqueta, 'id'>) {
    const id = Date.now().toString();
    this.etiquetasSignal.update(ets => [...ets, { ...etiqueta, id }]);
  }

  eliminar(id: string) {
    this.etiquetasSignal.update(ets => ets.filter(e => e.id !== id));
  }
}
