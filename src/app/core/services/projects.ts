
import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Project, CreateProjectRequest } from '../models/project.model';

@Injectable({
  providedIn: 'root',
})
export class Projects {
    private readonly httpClient = inject(HttpClient);
    private readonly apiUrl = `${environment.apiUrl}/api/projects`;

  getProjects(teamId: number): Observable<Project[]> {
    const queryParams = new HttpParams().set('teamId', teamId.toString());
    return this.httpClient.get<Project[]>(this.apiUrl, { params: queryParams });
  }

  createProject(projectData: CreateProjectRequest): Observable<Project> {
    return this.httpClient.post<Project>(this.apiUrl, projectData);
  }
}