import { Component, inject, signal, ChangeDetectionStrategy, OnInit, OnDestroy } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MatDialogRef, MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PacientesService } from '../../services/pacientes.service';

@Component({
  selector: 'app-nuevo-paciente-modal',
  imports: [
    ReactiveFormsModule, FormsModule, MatDialogModule, MatButtonModule, MatIconModule,
    MatInputModule, MatFormFieldModule, MatSelectModule,
    MatProgressSpinnerModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './nuevo-paciente-modal.component.html',
  styleUrl: './nuevo-paciente-modal.component.scss'
})
export class NuevoPacienteModalComponent implements OnInit, OnDestroy {

  private pacientesService = inject(PacientesService);
  private dialogRef = inject(MatDialogRef<NuevoPacienteModalComponent>);
  private dialog = inject(MatDialog);

  guardando       = signal(false);
  mostrarMasDatos = signal(false);
  private sub?: Subscription;

  // ── Etiquetas ──────────────────────────────────────────────────────
  selectedEtiqueta = signal<string | null>(null);

  abrirModalEtiquetas(): void {
    import('../seleccionar-etiqueta-modal/seleccionar-etiqueta-modal.component')
      .then(m => {
        const ref = this.dialog.open(m.SeleccionarEtiquetaModalComponent, {
          width: '400px',
          panelClass: 'paciente-dialog'
        });
        ref.afterClosed().subscribe((resultado: any) => {
          if (resultado !== undefined) {
            // Si retorna un string, lo seteamos, si retorna null, se borra (o si retorna string vacío)
            this.selectedEtiqueta.set(resultado);
          }
        });
      });
  }

  codigoPais = '+51';

  form = new FormGroup({
    tipoDocumento:   new FormControl('DNI'),
    documento:       new FormControl({ value: '', disabled: false }, [Validators.required, Validators.pattern('^[0-9]{8}$')]),
    nombres:         new FormControl('', [Validators.required, Validators.minLength(2), Validators.pattern("^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\\s'-]+$")]),
    apellidoPaterno: new FormControl('', [Validators.required, Validators.pattern("^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\\s'-]+$")]),
    apellidoMaterno: new FormControl('', [Validators.pattern("^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\\s'-]+$")]),
    telefono:        new FormControl({ value: '', disabled: false }, [Validators.required, Validators.pattern('^[0-9]{9}$')]),
    // Datos opcionales
    email:           new FormControl('', Validators.email),
    fechaNacimiento: new FormControl(''),
    sexo:            new FormControl(''),
    fuenteCaptacion: new FormControl(''),
    aseguradora:     new FormControl(''),
    notas:           new FormControl(''),
    tieneApoderado:  new FormControl(false),
  });

  tiposDocumento = ['DNI', 'Pasaporte', 'CE', 'RUC', 'Otro'];
  opcionesSexo   = ['Hombre', 'Mujer', 'Otro'];
  opcionesFuente = ['Recomendación', 'Redes sociales', 'Google', 'Publicidad', 'Otro'];
  opcionesSeguro = ['Sin seguro', 'EsSalud', 'SIS', 'EPS', 'Particular', 'Otro'];
  codigosPais    = [
    { code: '+51', flag: '🇵🇪' },
    { code: '+1',  flag: '🇺🇸' },
    { code: '+34', flag: '🇪🇸' },
    { code: '+57', flag: '🇨🇴' },
  ];

  ngOnInit(): void {
    this.sub = this.form.controls.tipoDocumento.valueChanges.subscribe(tipo => {
      this.actualizarValidadoresDocumento(tipo, this.form.controls.documento.disabled);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private actualizarValidadoresDocumento(tipo: string | null, disabled: boolean) {
    const ctrl = this.form.controls.documento;
    if (disabled) {
      ctrl.clearValidators();
    } else {
      if (tipo === 'DNI') {
        ctrl.setValidators([Validators.required, Validators.pattern('^[0-9]{8}$')]);
      } else if (tipo === 'RUC') {
        ctrl.setValidators([Validators.required, Validators.pattern('^[0-9]{11}$')]);
      } else {
        ctrl.setValidators([Validators.required, Validators.pattern('^[0-9A-Za-z]+$')]);
      }
    }
    ctrl.updateValueAndValidity();
  }

  toggleMasDatos(): void {
    this.mostrarMasDatos.update(v => !v);
  }

  /** "No tiene" en Documento — deshabilita el control con la API de reactive forms */
  onSinDocumento(checked: boolean): void {
    const ctrl = this.form.controls.documento;
    if (checked) {
      ctrl.disable();
    } else {
      ctrl.enable();
    }
    this.actualizarValidadoresDocumento(this.form.controls.tipoDocumento.value, checked);
    ctrl.setValue('');
  }

  /** "No tiene" en Teléfono — deshabilita el control con la API de reactive forms */
  onSinTelefono(checked: boolean): void {
    const ctrl = this.form.controls.telefono;
    if (checked) {
      ctrl.disable();
      ctrl.clearValidators();
    } else {
      ctrl.enable();
      ctrl.setValidators([Validators.required, Validators.pattern('^[0-9]{9}$')]);
    }
    ctrl.setValue('');
    ctrl.updateValueAndValidity();
  }

  guardar(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.guardando.set(true);

    const v = this.form.getRawValue(); // getRawValue incluye controles deshabilitados
    this.pacientesService.crear({
      nombres:         v.nombres ?? '',
      apellidos:       `${v.apellidoPaterno ?? ''} ${v.apellidoMaterno ?? ''}`.trim(),
      dni:             this.form.controls.documento.disabled ? undefined : (v.documento ?? undefined),
      telefono:        this.form.controls.telefono.disabled  ? undefined : (v.telefono ?? undefined),
      email:           v.email           ?? undefined,
      fechaNacimiento: v.fechaNacimiento ?? undefined,
      sexo:            v.sexo            ?? undefined,
      tipoAfiliacion:  v.aseguradora     ?? undefined,
      notas:           v.notas           ?? undefined,
      etiquetas:       this.selectedEtiqueta() ? [this.selectedEtiqueta()!] : [],
    }).subscribe({
      next: (paciente) => { this.guardando.set(false); this.dialogRef.close(paciente); },
      error: () => this.guardando.set(false)
    });
  }

  cerrar(): void { this.dialogRef.close(); }
}
