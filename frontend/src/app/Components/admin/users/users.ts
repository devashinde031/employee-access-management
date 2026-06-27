import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { UserService } from '../../../Services/users';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-users',
  standalone:false,
  templateUrl:'./users.html',
  styleUrls: ['./users.css']
})
export class Users {
  users: any[] = [];

  constructor( private cdr: ChangeDetectorRef,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }
  ngOnChanges(){
    this.users;
  }
  loadUsers(): void {

    this.userService
      .getUsers()
      .subscribe({
        next: (data) => {
          this.users = data;
          console.log(this.users);
            this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
        }
      });
  }

  changeRole(
    userId: number,
    role: string
  ): void {

    this.userService
      .updateRole(userId, role)
      .subscribe({
        next: () => {
          alert('Role updated');
          this.loadUsers();
        },
        error: (err) => {
          console.error(err);
        }
      });
  }
}
