import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AutenticationService } from '../servicios/autentication.service';


export const publicGuard: CanActivateFn = (route, state) => {
  const authService = inject(AutenticationService);
  const router = inject(Router);
  
  
  if (authService.sesionIniciada()) {
    router.navigate(['/home']);
    return false;
  }
  
  return true;
};