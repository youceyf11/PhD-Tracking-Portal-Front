import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // 1. Check Token
  const token = authService.getToken();
  if (!token) {
    console.error('AuthGuard: No token found. Redirecting to login.');
    router.navigate(['/login']);
    return false;
  }

  // 2. Check Roles
  const requiredRoles = route.data['roles'] as Array<string>;

  // If route has specific roles (like ['DOCTORANT'])
  if (requiredRoles && requiredRoles.length > 0) {
    const userRole = authService.getUserRole();
    console.log(`AuthGuard Check: User Role = "${userRole}", Required = ${JSON.stringify(requiredRoles)}`);

    if (!requiredRoles.includes(userRole)) {
      console.error('AuthGuard: Role mismatch! Access denied.');
      // Redirect to a safe page (like dashboard) or login
      router.navigate(['/dashboard']);
      return false;
    }
  }

  return true;
};
