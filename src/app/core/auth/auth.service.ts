import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { tap } from 'rxjs';


export interface LoginResult {
  token: string;
  fullName: string;
  role: 'Admin' | 'SalesManager' | 'SalesStaff';
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private url = `${environment.apiUrl}/Auth`;
  private http = inject(HttpClient);
  private router = inject(Router);


  // Restores the login after a page refresh
  private session = signal<LoginResult | null>(
    JSON.parse(sessionStorage.getItem('session') ?? 'null'),
  );


  user = this.session.asReadonly();
  token = computed(() => this.session()?.token ?? null);
  canAssign = computed(() => ['Admin', 'SalesManager'].includes(this.session()?.role ?? ''));

  login(email: string, password: string) {
  return this.http
    .post<LoginResult>(`${this.url}/login`, { email, password })
    .pipe(tap((result) => {
      sessionStorage.setItem('session', JSON.stringify(result));
      this.session.set(result);
    }));
  }

  logout() {
    sessionStorage.removeItem('session');
    this.session.set(null);
    this.router.navigate(['/login']);
  }

  // TEMPORARY fake user. Replaced by the real login later.
  // private _user = signal<User | null>({
  //   id: 1, name: 'Demo Manager', role: 'SalesManager'
  // });
  // user = this._user.asReadonly();
  // role = computed(() => this._user()?.role ?? null);

  // hasRole(roles?: Role[]): boolean {
  //   if (!roles || roles.length === 0) return true; // no restriction
  //   const r = this.role();
  //   return !!r && roles.includes(r);
  // }
  // // TEMPORARY: lets you test both roles. Delete after real login.
  // switchRole(role: Role) {
  //   this._user.set({ id: 1, name: role === 'SalesManager' ? 'Demo Manager' : 'Demo Staff', role });
  // }
}
