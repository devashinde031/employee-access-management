import { Component, OnInit } from '@angular/core';
import { ResourceService } from '../../../Services/resource';
import { AuthService } from '../../../Services/Services/auth';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../Services/users';
import { ChangeDetectorRef } from '@angular/core';
import { Resource } from '../../../models/resource/resource.model';
@Component({
  selector: 'app-resources',
  templateUrl: './resources.html',
  standalone:false,
  styleUrls: ['./resources.css']
})
export class Resources implements OnInit {
  isEditMode=false;
  resources: any[] = [];
  users: any[] = [];

  showForm = false;
resource: Resource | any;

  constructor(
    private resourceService: ResourceService,
    public auth: AuthService, private userService: UserService,private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadResources();
    this.loadUsers();
  }

  loadUsers() {
  this.userService.getUsers()
    .subscribe(data => {
      this.users = data;
    });
}

  loadResources() {
    this.resourceService
      .getResources()
      .subscribe(data => {
        this.resources = data;
        console.log(this.resource);
         this.cdr.detectChanges();
      });
  }

openCreateForm() {

  this.isEditMode = false;

  this.resource = {
    id: null,
    title: '',
    description: '',
    content: '',
    assignedUserId: null
  };

  this.showForm = true;
}
 resetForm() {

  this.showForm = false;

  this.isEditMode = false;

  this.resource = {
    id: null,
    title: '',
    description: '',
    content: '',
    assignedUserId: 0
  };

}
saveResource() {

  if (this.isEditMode) {

    this.resourceService
      .updateResource(
        this.resource.id!,
        this.resource
      )
      .subscribe(() => {

        this.loadResources();

        this.cancelForm();

      });

  } else {

    this.resourceService
      .createResource(this.resource)
      .subscribe(() => {

        this.loadResources();

        this.cancelForm();

      });

  }

}

editResource(resource: any) {

  this.showForm = true;

  this.isEditMode = true;

  this.resource = {
    id: resource.id,
    title: resource.title,
    description: resource.description,
    content: resource.content
  };

}

  deleteResource(id: number) {
    this.resourceService
      .deleteResource(id)
      .subscribe(() => {
        this.loadResources();
      });
  }

  assignResource(resource: any) {
    console.log(resource);
  }

  hasRole(role: string) {
    return this.auth.hasRole(role);
  }

  isAdminOrManager() {
    return this.auth.isAdminOrManager();
  }

  cancelForm() {

  this.showForm = false;

  this.isEditMode = false;

  this.resource = {
    id: null,
    title: '',
    description: '',
    content: '',
    assignedUserId: null
  };
}
}