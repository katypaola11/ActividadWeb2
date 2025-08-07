import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AutenticationService } from '../servicios/autentication.service';

export const loginGuard: CanActivateFn = () => {
  const authServicio = inject(AutenticationService);
  const router = inject(Router);

 
  if (authServicio.sesionIniciada()) {
    return true;
  }


  router.navigate(['/login']);
  return false;
};
