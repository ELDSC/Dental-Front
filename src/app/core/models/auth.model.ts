export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  usuarioId: string;
  nombreCompleto: string;
  rol: 'ADMIN' | 'DOCTOR';
}

export interface UsuarioSesion {
  id: string;
  nombreCompleto: string;
  rol: 'ADMIN' | 'DOCTOR';
}
