import { Component, inject, signal, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Cliente } from '../../../../core/models/cliente.model';
import { PacientesService } from '../../services/pacientes.service';

@Component({
  selector: 'app-perfil-paciente',
  imports: [RouterModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './perfil-paciente.component.html',
  styleUrl: './perfil-paciente.component.scss'
})
export class PerfilPacienteComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private pacientesService = inject(PacientesService);

  cliente = signal<Cliente | null>(null);
  cargando = signal(false);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.cargando.set(true);
      this.pacientesService.obtener(id).subscribe({
        next: (c) => { this.cliente.set(c); this.cargando.set(false); },
        error: () => this.cargando.set(false)
      });
    }
  }
}
