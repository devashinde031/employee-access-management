import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../Services/Services/auth';

@Component({
  selector: 'app-login',
  standalone:true,
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  login(): void {
    window.location.href =
      'http://localhost:8181/oauth2/authorization/google';
    
  }
}