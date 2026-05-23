import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest, UsuarioSesion } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly API = environment.apiUrl;
  usuarioActual = signal<UsuarioSesion | null>(null);

  constructor(private http: HttpClient, private router: Router) {
    this.cargarSesion();
  }

  login(req: LoginRequest) {
    return this.http.post<AuthResponse>(`${this.API}/auth/login`, req);
  }

  guardarSesion(resp: AuthResponse) {
    localStorage.setItem('token', resp.token);
    this.usuarioActual.set({
      id: resp.usuarioId,
      nombreCompleto: resp.nombreCompleto,
      rol: resp.rol
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.usuarioActual.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  private cargarSesion() {
    const token = this.getToken();
    if (token) {
      // TODO: decodificar el JWT para recuperar datos del usuario
      // Por ahora solo mantiene la sesión activa
    } else {
      // Mock de desarrollo
      this.usuarioActual.set({
        id: '1',
        nombreCompleto: 'Dr. Dentista',
        rol: 'ADMIN'
      });
    }
  }
}
