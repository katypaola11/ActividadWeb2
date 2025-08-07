import { CanMatchFn, Router } from '@angular/router';
import { inject } from '@angular/core';


export const autenticaGuard: CanMatchFn = (route, segments) => {

 const router = inject(Router);
  const loginExitoso = localStorage.getItem('user');
  if (loginExitoso){
    return true;
  }else{
    return router.parseUrl('/');
  } 
};
