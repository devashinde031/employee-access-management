import { Component } from '@angular/core';
import { AuthService } from '../../../Services/Services/auth';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-sidebar',
  standalone:true,
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class Sidebar {
  email: string | null = null;
role: string | null = null;
name: string | null = null;
  constructor(public authService:AuthService,private router:Router,private cdr: ChangeDetectorRef){};
  
  ngOnInit(): void {
setTimeout(() => {

    this.role = this.authService.getRole();
    this.name = this.authService.getName();

    this.cdr.detectChanges();

  }, 1000); // 1 second

  }
  goBack() {
        this.router.navigate(['/dashboard']);
  }
   hasRole(role: string): boolean {
  return this.role === role;
}

isAdminOrManager(): boolean {
  console.log("hello");
  return this.role === 'ADMIN' || this.role === 'MANAGER';
}

goTo(path: string) {
  this.router.navigate([path]);
}
}