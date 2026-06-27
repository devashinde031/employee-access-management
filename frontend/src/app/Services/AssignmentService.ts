import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AssignmentService {

  private apiUrl = 'http://localhost:8181/assignments';

  constructor(private http: HttpClient) {}

  // Assign resource to employee
  assignResource(
    resourceId: number,
    userId: number
  ): Observable<any> {

    return this.http.post(
      `${this.apiUrl}`,
      {
        resourceId,
        userId
      }
    );
  }

  // Get all assignments
  getAssignments(): Observable<any[]> {

    return this.http.get<any[]>(
      this.apiUrl
    );
  }

  // Get resources assigned to logged-in employee
  getMyResources(): Observable<any[]> {

    return this.http.get<any[]>(
      `${this.apiUrl}/my-resources`
    );
  }

  // Delete assignment
  deleteAssignment(
    assignmentId: number
  ): Observable<any> {

    return this.http.delete(
      `${this.apiUrl}/${assignmentId}`
    );
  }
}