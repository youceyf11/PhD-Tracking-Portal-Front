import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { LoginResponse } from '../../features/auth/models/auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API_URL = 'http://localhost:8080/api';
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';

  currentUser = signal<LoginResponse | null>(this.getUserFromStorage());

  constructor(private http: HttpClient, private router: Router) {}

  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/auth/login`, credentials).pipe(
      tap(res => {
        localStorage.setItem(this.TOKEN_KEY, res.token);
        localStorage.setItem(this.USER_KEY, JSON.stringify(res));
        this.currentUser.set(res);
      })
    );
  }

  register(data: any): Observable<any> {
    const headers = { Authorization: `Bearer ${this.getToken()}` };
    return this.http.post(`${this.API_URL}/users/register`, data, { headers });
  }


  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getUserRole(): string {
    // 1. Try to get user from Signal (memory)
    let user = this.currentUser();

    // 2. If memory is empty (e.g., page refresh), force read from LocalStorage
    if (!user) {
      const userStr = localStorage.getItem(this.USER_KEY);
      if (userStr) {
        user = JSON.parse(userStr);
      }
    }

    // 3. Check for the role
    if (user && user.role) {
      return user.role.trim();
    }

    console.warn('getUserRole: No role found in user object', user);
    return '';
  }


  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  private getUserFromStorage(): LoginResponse | null {
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }
}
