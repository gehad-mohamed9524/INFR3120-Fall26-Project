
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = () => {

  const auth = inject(Auth);
  const router = inject(Router);

  // Allow authenticated users to access the page
  if (auth.isLoggedIn()) {
    return true;
  }

  // Redirect unauthenticated users to login
  return router.createUrlTree(['/login']);
};
