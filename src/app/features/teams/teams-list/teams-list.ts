import { Component, inject, signal, OnInit } from '@angular/core';
import { Teams } from '../../../core/services/teams';
import { Router } from '@angular/router';
import { Team } from '../../../core/models/team.model';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialog } from '@angular/material/dialog';
import { ToastService } from '../../../core/services/toast.service';
import { CreateTeamDialog } from '../create-team-dialog/create-team-dialog';
import { AddMemberDialog } from '../add-member-dialog/add-member-dialog';

@Component({
  selector: 'app-teams-list',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatToolbarModule
  ],
  templateUrl: './teams-list.html',
  styleUrl: './teams-list.css',
})
export class TeamsList implements OnInit {

  private readonly teamsService = inject(Teams);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly toastService = inject(ToastService);


  teams = signal<Team[]>([]);          
  isLoading = signal<boolean>(true);   
  errorMessage = signal<string>('');    

  // Lifecycle - רץ אוטומטית כשהקומפוננטה עולה
  ngOnInit() {
    this.loadTeams();
  }

  // טעינת רשימת הצוותים
  loadTeams() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.teamsService.getTeams().subscribe({
      next: (teams) => {
        this.teams.set(teams);         
        this.isLoading.set(false);
        console.log('Teams fetched:', teams);
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set('שגיאה בטעינת הצוותים');
        this.toastService.error('שגיאה בטעינת הצוותים');
        console.error('Error fetching teams:', error);
      }
    });
  }

  // פתיחת דיאלוג ליצירת צוות
  openCreateTeamDialog() {
    const dialogRef = this.dialog.open(CreateTeamDialog, {
      width: '500px',
      disableClose: false,
      direction: 'rtl'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // אם נוצר צוות חדש, טען מחדש את הרשימה
        console.log('New team created:', result);
        this.loadTeams();
      }
    });
  }

  // מעבר לפרטי צוות (לעמוד הפרויקטים)
  viewTeam(teamId: number) {
    this.router.navigate(['/teams', teamId, 'projects']);
  }


  openAddMember(teamId: number) {
    const dialogRef = this.dialog.open(AddMemberDialog, {
      width: '400px',
      data: { teamId: teamId },
      direction: 'rtl'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // אם הוסף חבר בהצלחה, טען מחדש את הרשימה לעדכון הספירה
        console.log('Member added successfully');
        this.loadTeams();
      }
    });
  }
}
