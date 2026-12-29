// import { CanActivateFn, Router } from "@angular/router";
// import { AuthService, Role } from "../auth/auth.service";
// import { inject } from "@angular/core";

// export const roleGuard = (roles: Role[]): CanActivateFn => () => {
//   const auth = inject(AuthService);
//   const router = inject(Router);
//   return auth.hasRole(roles) ? true : router.createUrlTree(['/dashboard']);
// };
