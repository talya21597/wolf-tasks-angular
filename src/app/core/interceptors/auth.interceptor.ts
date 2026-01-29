import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { Auth } from '../services/auth';
import { ToastService } from '../services/toast.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(Auth);
  const toastService = inject(ToastService);
  const router = inject(Router);
  const token = authService.getToken();
  

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }
  
  // שלח את הבקשה הלאה וטפל בשגיאות
  return next(req).pipe(
    catchError(error => {
      // טיפול בשגיאות HTTP לפי קוד
      switch (error.status) {
        case 401:
          toastService.error('פג תוקף ההתחברות. נא להתחבר שנית.');
          authService.logout();
          router.navigate(['/login']);
          break;
        case 403:
          toastService.error('אין לך הרשאה לבצע פעולה זו');
          break;
        case 404:
          toastService.error('המשאב המבוקש לא נמצא');
          break;
        case 500:
          toastService.error('שגיאת שרת. נסה שוב מאוחר יותר.');
          break;
        case 0:
          toastService.error('לא ניתן להתחבר לשרת. בדוק את החיבור שלך.');
          break;
        default:
          if (error.status >= 400) {
            toastService.error(error.error?.error || 'אירעה שגיאה. נסה שנית.');
          }
      }
      return throwError(() => error);
    })
  );
};
