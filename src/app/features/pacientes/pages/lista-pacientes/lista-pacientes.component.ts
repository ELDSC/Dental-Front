import { Component, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatMenuModule } from '@angular/material/menu';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ClienteSummary } from '../../../../core/models/cliente.model';
import { PacientesService } from '../../services/pacientes.service';
import { NuevoPacienteModalComponent } from '../../components/nuevo-paciente-modal/nuevo-paciente-modal.component';

@Component({
  selector: 'app-lista-pacientes',
  imports: [
    MatTableModule, MatButtonModule, MatIconModule, MatInputModule,
    MatFormFieldModule, MatPaginatorModule, MatProgressSpinnerModule,
    MatMenuModule, FormsModule, MatDialogModule, MatTooltipModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './lista-pacientes.component.html',
  styleUrl: './lista-pacientes.component.scss'
})
export class ListaPacientesComponent {

  private pacientesService = inject(PacientesService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  pacientes = signal<ClienteSummary[]>([]);
  cargando = signal(false);
  busqueda = '';
  totalPacientes = signal(0);
  columnas: string[] = ['paciente', 'etiquetas', 'notas', 'acciones'];
  pageSize = 10;
  pageIndex = 0;

  constructor() { this.cargarPacientes(); }

  cargarPacientes(q = ''): void {
    this.cargando.set(true);
    this.pacientesService.listar(q, this.pageIndex, this.pageSize).subscribe({
      next: (res) => {
        this.pacientes.set(res.content);
        this.totalPacientes.set(res.totalElements);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false)
    });
  }

  buscar(): void {
    this.pageIndex = 0;
    this.cargarPacientes(this.busqueda);
  }

  exportarExcel(): void {
    console.log('Exportando pacientes a excel...');
    alert('Función de exportar a Excel en construcción.');
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.cargarPacientes(this.busqueda);
  }

  verPerfil(id: string): void {
    this.router.navigate(['/pacientes', id]);
  }

  abrirModal(): void {
    const ref = this.dialog.open(NuevoPacienteModalComponent, {
      width: 'auto',
      minWidth: '420px',
      maxWidth: '800px',
      disableClose: true,
      panelClass: 'paciente-dialog'
    });
    ref.afterClosed().subscribe((creado) => {
      if (creado) this.cargarPacientes(this.busqueda);
    });
  }
}
