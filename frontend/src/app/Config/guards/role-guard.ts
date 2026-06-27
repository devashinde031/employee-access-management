// import { inject } from '@angular/core';
// import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
// import { AuthService } from '../../Services/Services/auth';

// export const roleGuard: CanActivateFn = (
//   route: ActivatedRouteSnapshot
// ) => {

//   const authService = inject(AuthService);
//   const router = inject(Router);

//   const userRole = authService.getRole();
//   const allowedRoles = route.data['roles'] as string[];

//   if (
//     authService.isLoggedIn() &&
//     allowedRoles.includes(userRole)
//   ) {
//     return true;
//   }

//   router.navigate(['/dashboard']);
//   return false;
// };
import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../../Services/Services/auth';

export const roleGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot
) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  const userRole = authService.getRole();
  const allowedRoles = (route.data['roles'] as string[]) || [];

  // 1. Not logged in → login page
  if (!authService.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  // 2. Role missing → deny access
  if (!userRole) {
    router.navigate(['/login']);
    return false;
  }

  // 3. Role check
  if (allowedRoles.includes(userRole)) {
    return true;
  }

  // 4. Unauthorized role
  router.navigate(['/dashboard']);
  return false;
};