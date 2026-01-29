import { Component, inject } from '@angular/core';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { Teams } from '../../../core/services/teams';
import { ToastService } from '../../../core/services/toast.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-team-dialog',
  imports: [
    CommonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    FormsModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './create-team-dialog.html',
  styleUrl: './create-team-dialog.css',
})
export class CreateTeamDialog {
  private readonly teamsService = inject(Teams);
  private readonly dialogRef = inject(MatDialogRef<CreateTeamDialog>);
  private readonly toastService = inject(ToastService);

  teamName: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';

  onCancel(): void {
    this.dialogRef.close();
  }

  onSubmit(): void {
    if (!this.teamName.trim()) {
      this.errorMessage = 'נא להזין שם צוות';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.teamsService.createTeam({ name: this.teamName }).subscribe({
      next: (team) => {
        console.log('Team created:', team);
        this.toastService.success('הצוות נוצר בהצלחה!');
        this.dialogRef.close(team); // מחזיר את הצוות החדש
      },
      error: (error) => {
        console.error('Error creating team:', error);
        this.errorMessage = 'שגיאה ביצירת הצוות';
        this.toastService.error('שגיאה ביצירת הצוות');
        this.isLoading = false;
      }
    });
  }
}
