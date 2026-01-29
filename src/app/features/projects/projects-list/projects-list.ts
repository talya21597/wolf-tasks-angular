import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Projects } from '../../../core/services/projects';
import { Project } from '../../../core/models/project.model';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialog } from '@angular/material/dialog';
import { ToastService } from '../../../core/services/toast.service';
import { CreateProject } from '../create-new-project/create-project/create-project';

@Component({
  selector: 'app-projects-list',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatToolbarModule
  ],
  templateUrl: './projects-list.html',
  styleUrl: './projects-list.css',
})
export class ProjectsList implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly projectsService = inject(Projects);
  private readonly dialog = inject(MatDialog);
  private readonly toastService = inject(ToastService);
  
  teamId: number = 0;
  projects = signal<Project[]>([]);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string>('');
  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.teamId = +params.get('teamId')!;
      this.loadProjects();
    });
  }
  loadProjects() {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.projectsService.getProjects(this.teamId).subscribe({
      next: (projects) => {
        // סינון הפרויקטים לפי ה-teamId הנוכחי (מכיוון שהשרת מחזיר את כל הפרויקטים)
        const filteredProjects = projects.filter(project => project.team_id === this.teamId);
        this.projects.set(filteredProjects);
        this.isLoading.set(false);
        console.log('Projects fetched for team', this.teamId, ':', filteredProjects);
      },
      error: (error) => {
        this.errorMessage.set('שגיאה בטעינת הפרויקטים');
        this.isLoading.set(false);
        this.toastService.error('שגיאה בטעינת הפרויקטים');
        console.error('Error fetching projects:', error); 
      }
    });
  }

  // חזרה לעמוד הצוותים
  goBackToTeams() {
    this.router.navigate(['/teams']);
  }

  // מעבר לעמוד המשימות של פרויקט
  viewProjectTasks(projectId: number) {
    this.router.navigate(['/teams', this.teamId, 'projects', projectId, 'tasks']);
  }

  // קבלת צבע סטטוס
  getStatusColor(status?: string): string {
    switch(status?.toLowerCase()) {
      case 'active': return 'primary';
      case 'completed': return 'accent';
      case 'on-hold': return 'warn';
      default: return '';
    }
  }
openCreateProjectDialog() {
  const dialogRef = this.dialog.open( CreateProject, {
    width: '500px',
    data: { teamId: this.teamId },
    direction: 'rtl'
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.loadProjects(); // רענן רשימה
    }
  });
}
  // קבלת טקסט סטטוס בעברית
  getStatusText(status?: string): string {
    switch(status?.toLowerCase()) {
      case 'active': return 'פעיל';
      case 'completed': return 'הושלם';
      case 'on-hold': return 'בהמתנה';
      default: return 'ללא סטטוס';
    }
  }
}

