import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Dashboard } from './features/dashboard/dashboard/dashboard';
import { TeamsList } from './features/teams/teams-list/teams-list';
import { authGuard } from './core/guards/auth-guard';
import { ProjectsList } from './features/projects/projects-list/projects-list';
import { TaskBoardComponent } from './features/tasks/task-board/task-board';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'teams', component: TeamsList, canActivate: [authGuard] },
  {
    path: 'teams/:teamId/projects',
    component: ProjectsList,
    canActivate: [authGuard],
  },
  {
    path: 'teams/:teamId/projects/:projectId/tasks',
    component: TaskBoardComponent,
    canActivate: [authGuard],
  }
];
