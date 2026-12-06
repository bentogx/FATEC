import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const autenticadoGuard: CanActivateFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.cliente() && auth.sessaoCarregando()) await auth.restaurarSessao();
  return auth.cliente()
    ? true
    : router.createUrlTree(['/login'], { queryParams: { redirect: '/meus-pedidos' } });
};
