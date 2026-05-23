import { Component, inject, signal, ChangeDetectionStrategy, OnInit, OnDestroy } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-agregar-familiar-modal',
  standalone: true,
  imports: [
    ReactiveFormsModule, FormsModule, MatDialogModule, MatButtonModule, MatIconModule,
    MatInputModule, MatFormFieldModule, MatSelectModule, MatProgressSpinnerModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './agregar-familiar-modal.html',
  styleUrl: './agregar-familiar-modal.scss'
})
export class AgregarFamiliarModal implements OnInit, OnDestroy {
  private dialogRef = inject(MatDialogRef<AgregarFamiliarModal>);

  guardando = signal(false);
  private sub?: Subscription;

  codigoPais = '+51';

  form = new FormGroup({
    email: new FormControl('', Validators.email),
    tipoDocumento: new FormControl('DNI'),
    documento: new FormControl({ value: '', disabled: false }, [Validators.required, Validators.pattern('^[0-9]{8}$')]),
    nombres: new FormControl('', [Validators.required, Validators.minLength(2), Validators.pattern("^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\\s'-]+$")]),
    apellidos: new FormControl('', [Validators.required, Validators.pattern("^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\\s'-]+$")]),
    direccion: new FormControl(''),
    telefono: new FormControl('', [Validators.pattern('^[0-9]{9}$')]),
    relacion: new FormControl('', Validators.required),
    esApoderado: new FormControl(false)
  });

  tiposDocumento = ['DNI', 'Pasaporte', 'CE', 'Otro'];
  opcionesRelacion = ['Mamá', 'Papá', 'Hijo(a)', 'Hermano(a)', 'Pareja', 'Otro'];
  codigosPais = [
    { code: '+51', flag: '🇵🇪' },
    { code: '+1', flag: '🇺🇸' },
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
      } else {
        ctrl.setValidators([Validators.required, Validators.pattern('^[0-9A-Za-z]+$')]);
      }
    }
    ctrl.updateValueAndValidity();
  }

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

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.guardando.set(true);
    const v = this.form.getRawValue();

    // Simulando el guardado (luego se conectará con el backend real)
    setTimeout(() => {
      this.guardando.set(false);
      this.dialogRef.close({
        ...v,
        telefonoCompleto: v.telefono ? `${this.codigoPais} ${v.telefono}` : null
      });
    }, 800);
  }

  cerrar(): void {
    this.dialogRef.close();
  }
}
