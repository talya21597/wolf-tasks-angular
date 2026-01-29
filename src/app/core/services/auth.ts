import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { AuthResponse, RegisterRequest, LoginRequest } from '../models/user.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import { Router } from '@angular/router';
import { tap } from 'rxjs/internal/operators/tap';
import { login as stateLogin, logout as stateLogout, currentUser, isAuthenticated, authToken } from '../state';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly url = environment.apiUrl;
  
  // שימוש ב-State הגלובלי
  currentUser = currentUser;
  isAuthenticated = isAuthenticated;
  
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.httpClient.post<AuthResponse>(`${this.url}/api/auth/register`, request).pipe(
      tap((response) => {
        stateLogin(response.user, response.token);
      })
    );
  }

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.httpClient.post<AuthResponse>(`${this.url}/api/auth/login`, request).pipe(
      tap((response) => {
        stateLogin(response.user, response.token);
      })
    );
  }

  getToken(): string | null {
    return authToken();
  }

  logout(): void {
    stateLogout();
    this.router.navigate(['/login']);
  }
}
