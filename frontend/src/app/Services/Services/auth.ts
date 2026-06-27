import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';



@Injectable({
  providedIn: 'root'
})
export class AuthService {

//   getRole(): string {
//     return localStorage.getItem('role') || '';
//   }

//   getToken(): string | null {
//     return localStorage.getItem('token');
//   }

//   isAdmin(): boolean {
//     return this.getRole() === 'ADMIN';
//   }

//   isManager(): boolean {
//     return this.getRole() === 'MANAGER';
//   }

//   isEmployee(): boolean {
//     return this.getRole() === 'EMPLOYEE';
//   }

//   isLoggedIn(): boolean {
//     return !!localStorage.getItem('token');
//   }

//   login(token: string, role: string): void {
//     localStorage.setItem('token', token);
//     localStorage.setItem('role', role);
//   }

//   logout(): void {
//     localStorage.clear();
//   }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUser(): any {
    const token = this.getToken();
    if (!token) return null;

    return jwtDecode(token);
  }

  getRole(): string {
    return this.getUser()?.role || null;
  }
  hasRole(role: string): boolean {
    return this.getRole() === role;
  }
  getEmail(): string | null {
    return this.getUser()?.sub || null;
  }
  getName(): string | null {
  return this.getUser()?.name || null;
}
  isLoggedIn(): boolean {
    return !!this.getToken();
  }
  isAdminOrManager(): boolean {
    return ['ADMIN', 'MANAGER'].includes(this.getRole());
  }
  logout() {
    localStorage.removeItem('token');
  }
}

