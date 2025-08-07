
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AutenticationService } from '../servicios/autentication.service';


export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AutenticationService);
  const router = inject(Router);
  
  if (authService.sesionIniciada()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};