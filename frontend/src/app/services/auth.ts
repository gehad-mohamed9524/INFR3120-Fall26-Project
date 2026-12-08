
import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

// Backend API address
export const API_URL =
  ['localhost', '127.0.0.1'].includes(window.location.hostname)
    ? 'http://localhost:3000/api'
    : 'https://studycircle-api-irxp.onrender.com/api';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  // Store the user's authentication token
  private token = signal<string | null>(
    sessionStorage.getItem('token')
  );

  // Check whether the user is logged in
  isLoggedIn = computed(() => !!this.token());

  constructor(private http: HttpClient) {}

  // Register a new user
  register(user: any) {
    return this.http.post(`${API_URL}/auth/register`, user);
  }

  // Authenticate the user and store the token
  login(credentials: any) {
    return this.http.post<any>(
      `${API_URL}/auth/login`, credentials
    ).pipe(
      tap(response => {
        sessionStorage.setItem('token', response.token);
        this.token.set(response.token);
      })
    );
  }

  // Retrieve the authentication token
  getToken() {
    return this.token();
  }

  // Log out the current user
  logout() {
    sessionStorage.removeItem('token');
    this.token.set(null);
  }
}
