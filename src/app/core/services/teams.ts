import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import {  User } from '../models/user.model';
import { Team, CreateTeamRequest } from '../models/team.model';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class Teams {
  
    private readonly url = environment.apiUrl;
    private readonly httpClient = inject( HttpClient);
    private readonly router = inject(Router);
  constructor() {
    this.getTeams();
  }

 getTeams (): Observable<Team[]> {
    return this.httpClient.get<Team[]>(`${this.url}/api/teams/`);
  }
  
createTeam(request: CreateTeamRequest): Observable<Team> {
  return this.httpClient.post<Team>(`${this.url}/api/teams`, request);
}
   addMember(teamId: number, userId: number, role: string): Observable<void> {
  const body = { userId: userId, role: role };
  return this.httpClient.post<void>(`${this.url}/api/teams/${teamId}/members`, body);
}
}