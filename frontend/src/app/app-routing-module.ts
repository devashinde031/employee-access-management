import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './Components/login/login';
import { Dashboard } from './Components/dashboard/dashboard';
import { Users } from './Components/admin/users/users';
import { MyResources } from './Components/my-resources/my-resources';
import { roleGuard } from './Config/guards/role-guard';
import { Resources } from './Components/admin/resources/resources';
import { Assignments } from './Components/admin/assignments/assignments';
import { authGuard } from './Config/guards/authGuard';
import { loginGuard } from './Config/guards/login.guard';
import { LoginSuccess } from './Components/login/login-success/login-success';
import { ManageRole } from './Components/manage-role/manage-role';

// export const routes: Routes = [


//   {
//     path: '',
//     redirectTo: 'users',
//     pathMatch: 'full'
//   },

//   {
//     path: 'dashboard',
//     component: Users
//   },

//   {
//     path: 'users',
//     component: Users,
//     canActivate: [roleGuard],
//     data: {
//       roles: ['ADMIN']
//     }
//   },

//   {
//     path: 'resources',
//     component: Resources,
//     canActivate: [roleGuard],
//     data: {
//       roles: ['ADMIN', 'MANAGER']
//     }
//   },

//   {
//     path: 'my-resources',
//     component: MyResources,
//     canActivate: [roleGuard],
//     data: {
//       roles: ['ADMIN', 'MANAGER', 'EMPLOYEE']
//     }
//   }
// ];

export const routes: Routes = [


{
  path: '',
  redirectTo: 'login',
  pathMatch: 'full'
},
{
  path: 'login',
  component: Login
},

  {
    path: 'dashboard',
    component: Dashboard,
    //canActivate: [authGuard]
  },

  // ADMIN
  {
    path: 'admin/users',
    component: Users,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN','MANAGER']
    }
  },

  // {
  //   path: 'admin/resources',
  //   component: Resources,
  //   canActivate: [authGuard, roleGuard],
  //   data: {
  //     roles: ['ADMIN']
  //   }
  // },

  {
    path: 'admin/ManageRole',
    component: ManageRole,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN']
    }
  },

  // MANAGER
  {
    path: 'admin/resources',
    component: Resources,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN', 'MANAGER']
    }
  },

  {
    path: 'manager/assignments',
    component: ManageRole,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN', 'MANAGER']
    }
  },

  // EMPLOYEE
  {
    path: 'employee/resources',
    component: Resources,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN', 'MANAGER', 'EMPLOYEE']
    }
  },

];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
