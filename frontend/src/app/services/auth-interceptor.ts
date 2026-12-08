
import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { Auth, API_URL } from './auth';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const auth = inject(Auth);
  const token = auth.getToken();

  // Only attach the token to StudyCircle API requests
  if (token && req.url.startsWith(API_URL + '/sessions')) {

    const authRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next(authRequest).pipe(
      catchError(error => {

        // Clear authentication if the token is rejected
        if (error.status === 401) {
          auth.logout();
        }

        return throwError(() => error);
      })
    );
  }

  return next(req);
};
