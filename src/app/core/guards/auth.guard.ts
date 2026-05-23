import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  // TEMPORAL: Bypass para desarrollo del frontend
  return true;

  // if (auth.isLoggedIn()) return true;
  // router.navigate(['/login']);
  // return false;
};
