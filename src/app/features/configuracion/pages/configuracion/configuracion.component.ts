import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EtiquetasService } from '../../../../core/services/etiquetas.service';

@Component({
  selector: 'app-configuracion',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="config-page">
      <div class="header-row">
        <h2>Configuración</h2>
        <p class="subtitle">Ajustes generales del sistema y listas de valores</p>
      </div>
      
      <div class="config-section">
        <div class="section-header">
          <h3>Gestión de Etiquetas</h3>
          <p>Crea o elimina etiquetas para clasificar a los pacientes.</p>
        </div>

        <div class="tags-container">
          <!-- Columna izquierda: Lista de etiquetas actuales -->
          <div class="tags-list-card">
            <h4>Etiquetas actuales</h4>
            
            <div class="tags-grid">
              @for (et of etiquetas(); track et.id) {
                <div class="tag-row">
                  <span class="etiqueta-chip" [style.--chip-color]="et.color" [style.--chip-bg]="et.bg">
                    {{ et.texto }}
                  </span>
                  <button type="button" class="btn-delete" (click)="eliminar(et.id)" title="Eliminar etiqueta">
                    <span class="material-symbols-outlined">delete</span>
                  </button>
                </div>
              }
              @if (etiquetas().length === 0) {
                <p class="empty-msg">No hay etiquetas creadas.</p>
              }
            </div>
          </div>

          <!-- Columna derecha: Formulario de nueva etiqueta -->
          <div class="new-tag-card">
            <h4>Nueva Etiqueta</h4>
            
            <div class="form-group">
              <label>Nombre de la etiqueta</label>
              <input type="text" [(ngModel)]="nuevoTexto" placeholder="Ej: Moroso, Frecuente..." />
            </div>

            <div class="form-group">
              <label>Color</label>
              <div class="color-picker">
                @for (opcion of opcionesColor; track opcion.bg) {
                  <button 
                    type="button"
                    class="color-option"
                    [class.selected]="colorSeleccionado === opcion"
                    [style.background]="opcion.bg"
                    [style.color]="opcion.color"
                    (click)="colorSeleccionado = opcion"
                  >
                    @if (colorSeleccionado === opcion) {
                      <span class="material-symbols-outlined check-icon">check</span>
                    }
                  </button>
                }
              </div>
            </div>

            <button type="button" class="btn-crear" (click)="crearEtiqueta()" [disabled]="!nuevoTexto.trim()">
              Crear Etiqueta
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './configuracion.component.scss'
})
export class ConfiguracionComponent {
  private etiquetasService = inject(EtiquetasService);
  
  etiquetas = this.etiquetasService.etiquetas;

  nuevoTexto = '';
  
  opcionesColor = [
    { color: '#059669', bg: '#d1fae5' }, // Green
    { color: '#7c3aed', bg: '#ede9fe' }, // Purple
    { color: '#dc2626', bg: '#fee2e2' }, // Red
    { color: '#0369a1', bg: '#dbeafe' }, // Blue
    { color: '#0891b2', bg: '#e0f2fe' }, // Cyan
    { color: '#d97706', bg: '#fef3c7' }, // Amber
    { color: '#475569', bg: '#f1f5f9' }, // Slate
    { color: '#db2777', bg: '#fce7f3' }  // Pink
  ];

  colorSeleccionado = this.opcionesColor[0];

  crearEtiqueta() {
    if (!this.nuevoTexto.trim()) return;
    this.etiquetasService.agregar({
      texto: this.nuevoTexto.trim(),
      color: this.colorSeleccionado.color,
      bg: this.colorSeleccionado.bg
    });
    this.nuevoTexto = '';
  }

  eliminar(id: string) {
    if (confirm('¿Estás seguro de eliminar esta etiqueta?')) {
      this.etiquetasService.eliminar(id);
    }
  }
}
