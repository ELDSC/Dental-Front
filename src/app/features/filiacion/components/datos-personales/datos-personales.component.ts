import { Component, inject, effect, signal } from '@angular/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { PerfilPacienteComponent } from '../../../pacientes/pages/perfil-paciente/perfil-paciente.component';
import { PacientesService } from '../../../pacientes/services/pacientes.service';
import { Cliente, Familiar } from '../../../../core/models/cliente.model';

@Component({
  selector: 'app-datos-personales',
  standalone: true,
  imports: [MatSnackBarModule, ReactiveFormsModule, MatDialogModule],
  templateUrl: './datos-personales.component.html',
  styleUrl: './datos-personales.component.scss'
})
export class DatosPersonalesComponent {
  private snackBar = inject(MatSnackBar);
  private fb = inject(FormBuilder);
  public parent = inject(PerfilPacienteComponent);
  private pacientesService = inject(PacientesService);
  private dialog = inject(MatDialog);

  form = this.fb.group({
    nombres: [''],
    apellidoPaterno: [''],
    apellidoMaterno: [''],
    tipoDocumento: ['DNI'],
    documento: [''],
    codigoPais: ['+51'],
    telefono: [''],
    email: [''],
    fechaNacimiento: [''],
    sexo: ['Hombre'],
    direccion: [''],
    notas: ['']
  });

  guardando = signal(false);

  constructor() {
    effect(() => {
      const c = this.parent.cliente();
      if (c) {
        this.form.patchValue({
          nombres: c.nombres || '',
          apellidoPaterno: c.apellidos?.split(' ')[0] || '',
          apellidoMaterno: c.apellidos?.split(' ').slice(1).join(' ') || '',
          documento: c.dni || '',
          telefono: c.telefono || '',
          email: c.email || '',
          fechaNacimiento: c.fechaNacimiento || '',
          sexo: c.sexo || 'Hombre',
          direccion: c.direccion || '',
          notas: c.notas || ''
        }, { emitEvent: false });
      }
    });
  }

  guardarDatos() {
    const c = this.parent.cliente();
    if (!c) return;
    
    this.guardando.set(true);
    const v = this.form.value;

    this.pacientesService.actualizar(c.id, {
      nombres: v.nombres || '',
      apellidos: `${v.apellidoPaterno || ''} ${v.apellidoMaterno || ''}`.trim(),
      dni: v.documento || undefined,
      telefono: v.telefono || undefined,
      email: v.email || undefined,
      fechaNacimiento: v.fechaNacimiento || undefined,
      sexo: v.sexo || undefined,
      notas: v.notas || undefined
    }).subscribe({
      next: (actualizado: Cliente) => {
        this.guardando.set(false);
        this.parent.cliente.set(actualizado); // Update the parent signal
        this.snackBar.open('Datos guardados correctamente', 'Cerrar', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-snackbar']
        });
      },
      error: () => {
        this.guardando.set(false);
        this.snackBar.open('Error al guardar datos', 'Cerrar', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  agregarFamiliar() {
    import('../agregar-familiar-modal/agregar-familiar-modal').then(m => {
      const ref = this.dialog.open(m.AgregarFamiliarModal, {
        width: '600px',
        panelClass: 'paciente-dialog'
      });
      ref.afterClosed().subscribe((res: Familiar) => {
        if (res) {
          const c = this.parent.cliente();
          if (!c) return;

          const familiares = c.familiares ? [...c.familiares] : [];
          familiares.push({ ...res, id: Date.now().toString() });

          this.pacientesService.actualizar(c.id, { familiares }).subscribe({
            next: (actualizado: Cliente) => {
              this.parent.cliente.set(actualizado);
              this.snackBar.open('Familiar agregado exitosamente', 'Cerrar', {
                duration: 3000,
                horizontalPosition: 'center',
                verticalPosition: 'bottom',
                panelClass: ['success-snackbar']
              });
            }
          });
        }
      });
    });
  }
}
