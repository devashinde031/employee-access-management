import { NgModule, provideBrowserGlobalErrorListeners, resource } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

import { MyResources } from './Components/my-resources/my-resources';
import { Assignments } from './Components/admin/assignments/assignments';
import { Resources } from './Components/admin/resources/resources';
import { ManageRole } from './Components/manage-role/manage-role';
import { Login } from './Components/login/login';
import { Dashboard } from './Components/dashboard/dashboard';
import { JwtInterceptor } from './Config/interceptors/interceptors';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Header } from './Components/layout/header/header';
import { Sidebar } from './Components/layout/sidebar/sidebar';
import { Users } from './Components/admin/users/users';
import { LoginSuccess } from './Components/login/login-success/login-success';

@NgModule({
  declarations: [
    App,
    MyResources,
    Assignments,
    ManageRole,
    Header,
    Users,
    Resources,
    Dashboard,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule, Sidebar,Login,LoginSuccess],
  providers: [
    provideBrowserGlobalErrorListeners(),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true,
    },
  ],
  bootstrap: [App],
})
export class AppModule {}
