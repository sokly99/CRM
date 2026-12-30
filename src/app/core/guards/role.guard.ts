import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const roleGuard: CanActivateFn = route => {
  const allowed: string[] = route.data['roles'] ?? [];
  const role = localStorage.getItem('role') ?? '';

  return allowed.includes(role)
    ? true
    : inject(Router).createUrlTree(['/leads']);
};
