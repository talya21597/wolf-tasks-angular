import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { isAuthenticated } from '../state';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  if (isAuthenticated()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};
