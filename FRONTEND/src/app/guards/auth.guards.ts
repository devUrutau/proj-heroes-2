import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.hasToken()) {
    // Possui token: autoriza a navegação
    return true;
  }

  // Não possui token: redireciona para a tela de login
  router.navigate(['/login']);
  return false;
};
