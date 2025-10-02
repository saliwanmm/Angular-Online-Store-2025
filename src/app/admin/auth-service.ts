import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environments';
import { tap } from 'rxjs';

import { UserInterface } from '../interfaces/model-interface';

function safeLocalStorage(): Storage | null {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    return localStorage;
  }
  return null;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private http: HttpClient
  ) { }

  login( User: UserInterface ) {
    return this.http.post(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${environment.apiKey}`, User)
    .pipe(
      tap((response: any) => this.setToken(response))
    )
  }

  private setToken(response: any) {
    const ls = safeLocalStorage();
    if (!ls) return; // SSR → нічого не робимо

    if (response) {
      const expData = new Date(new Date().getTime() + +response.expiresIn * 1000);
      ls.setItem("fb-token-exp", expData.getTime().toString());
      ls.setItem("fb-token", response.idToken);
    } else {
      ls.clear();
    }
  }

  get token(): string | null {
    const ls = safeLocalStorage();
    if (!ls) return null;

    const expRaw = ls.getItem("fb-token-exp");
    if (!expRaw) {
      this.logout();
      return null;
    }

    const expMs = Number(expRaw);
    if (Number.isNaN(expMs) || Date.now() > expMs) {
      this.logout();
      return null;
    }

    return ls.getItem("fb-token");
  }

  logout() {
    this.setToken(null)
  }

  isAuthenticated(): boolean {
    const ls = safeLocalStorage();
    const token = this.token;
    return !!token;
  }
}
