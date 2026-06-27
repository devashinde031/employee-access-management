import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../Services/Services/auth';
@Component({
  selector: 'app-dashboard',
  standalone:false,
  templateUrl: './dashboard.html',
   styleUrls: ['./dashboard.css']
})
export class Dashboard {
   email: string | null = null;
role: string | null = null;
name: string | null = null;
  constructor(private authService: AuthService,private http:HttpClient, private route: ActivatedRoute,private router:Router, public auth: AuthService){}

  ngOnInit() {
       
    const token = this.route.snapshot.queryParamMap.get('token');
  
    if (token) {
      localStorage.setItem('token', token);

      // remove token from URL
      this.router.navigate([], {
        queryParams: {}
      });
    }

    console.log(localStorage.getItem('token'));
     this.role = this.authService.getRole();
     this.email = this.authService.getEmail();
     this.name=this.authService.getName();
  console.log(this.email);
  console.log(this.role);
}

 logout() {

    localStorage.removeItem('token');

    this.router.navigate(['/login']);
  }
}
