import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { Resource } from '../models/resource/resource.model';

@Injectable({
  providedIn: 'root'
})
export class ResourceService {

  private apiUrl =
    'http://localhost:8181/resources';

  constructor(
    private http: HttpClient
  ) {}

  getResources(): Observable<Resource[]> {
    return this.http.get<Resource[]>(this.apiUrl);
  }

  createResource(
    resource: Resource
  ): Observable<Resource> {

    return this.http.post<Resource>(
      this.apiUrl,
      resource
    );
  }

  updateResource(
    id: number,
    resource: Resource
  ): Observable<Resource> {

    return this.http.put<Resource>(
      `${this.apiUrl}/${id}`,
      resource
    );
  }

  deleteResource(
    id: number
  ): Observable<any> {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }
}