import { Component, inject } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { EtiquetasService } from '../../../../core/services/etiquetas.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-seleccionar-etiqueta-modal',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  template: `
    <div class="modal-wrap">
      <div class="modal-header">
        <span class="modal-title">Seleccionar Etiqueta</span>
        <button class="close-btn" type="button" (click)="cerrar()">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>

      <div class="modal-body">
        <div class="etiquetas-grid">
          @for (et of etiquetasDisponibles(); track et.id) {
            <button
              type="button"
              class="etiqueta-chip"
              [style.--chip-color]="et.color"
              [style.--chip-bg]="et.bg"
              (click)="seleccionar(et.texto)"
            >
              {{ et.texto }}
            </button>
          }
        </div>
        <p class="etiquetas-info">
          Puedes crear y gestionar tus etiquetas desde Configuración > Etiquetas.
        </p>
      </div>
    </div>
  `,
  styles: [`
    .modal-wrap { font-family: 'Roboto', sans-serif; background: #fff; display: flex; flex-direction: column; }
    .modal-header { display: flex; align-items: center; justify-content: space-between; padding: 16px 24px 14px; border-bottom: 1px solid #e8edf2; }
    .modal-title { font-size: 15.5px; font-weight: 500; color: #1e293b; }
    .close-btn { background: none; border: none; cursor: pointer; color: #94a3b8; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; border-radius: 6px; transition: color 0.15s, background 0.15s; }
    .close-btn:hover { color: #475569; background: #f1f5f9; }
    .modal-body { padding: 20px 24px 24px; }
    
    .etiquetas-grid { display: flex; flex-wrap: wrap; gap: 8px; }
    .etiqueta-chip {
      display: inline-flex; align-items: center; border: 2px solid transparent; border-radius: 20px;
      padding: 5px 14px; font-size: 13px; font-weight: 500; cursor: pointer;
      transition: transform 0.1s, box-shadow 0.1s;
      background-color: var(--chip-bg); color: var(--chip-color);
    }
    .etiqueta-chip:hover { transform: translateY(-1px); box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12); }
    .etiquetas-info { margin: 16px 0 0; font-size: 12px; color: #94a3b8; line-height: 1.5; border-top: 1px solid #f1f5f9; padding-top: 12px; }
  `]
})
export class SeleccionarEtiquetaModalComponent {
  private dialogRef = inject(MatDialogRef<SeleccionarEtiquetaModalComponent>);
  private etiquetasService = inject(EtiquetasService);

  etiquetasDisponibles = this.etiquetasService.etiquetas;

  seleccionar(texto: string): void {
    this.dialogRef.close(texto);
  }

  cerrar(): void {
    this.dialogRef.close();
  }
}
