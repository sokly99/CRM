import { computed, Injectable, signal } from '@angular/core';

export type Role = 'SalesManager' | 'SalesStaff';

export interface User {
  id: number;
  name: string;
  role: Role;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // TEMPORARY fake user. Replaced by the real login later.
  private _user = signal<User | null>({
    id: 1, name: 'Demo Manager', role: 'SalesManager'
  });
  user = this._user.asReadonly();
  role = computed(() => this._user()?.role ?? null);

  hasRole(roles?: Role[]): boolean {
    if (!roles || roles.length === 0) return true; // no restriction
    const r = this.role();
    return !!r && roles.includes(r);
  }
  // TEMPORARY: lets you test both roles. Delete after real login.
  switchRole(role: Role) {
    this._user.set({ id: 1, name: role === 'SalesManager' ? 'Demo Manager' : 'Demo Staff', role });
  }
}
