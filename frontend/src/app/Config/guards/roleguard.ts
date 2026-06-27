import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router
} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {

  constructor(
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot
  ): boolean {

    const role =
      localStorage.getItem('role');

    const allowedRoles =
      route.data['roles'];

    if (
      role &&
      allowedRoles.includes(role)
    ) {
      return true;
    }

    this.router.navigate(
      ['/dashboard']
    );

    return false;
  }
}