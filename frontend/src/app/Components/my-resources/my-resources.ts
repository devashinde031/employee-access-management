import { Component } from '@angular/core';
import { AssignmentService } from '../../Services/AssignmentService';

@Component({
  selector: 'app-my-resources',
  standalone: false,
  templateUrl: './my-resources.html',
  styleUrl: './my-resources.css',
})
export class MyResources {
   resources: any[] = [];

  constructor(
    private assignmentService: AssignmentService
  ) {}

  ngOnInit(): void {

    this.assignmentService
      .getMyResources()
      .subscribe(data => {
        this.resources = data;
      });

  }
}
