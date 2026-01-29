import { Component, inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { Projects } from '../../../../core/services/projects';
import { ToastService } from '../../../../core/services/toast.service';
@Component({
  selector: 'app-create-project',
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
  templateUrl: './create-project.html',
  styleUrl: './create-project.css',
})
export class CreateProject {
  private readonly projectsService = inject(Projects);
  private readonly dialogRef = inject(MatDialogRef<CreateProject>);
  private readonly toastService = inject(ToastService);

  public data = inject(MAT_DIALOG_DATA); // מקבל את ה-teamId מהמסך הקודם

  // המשתנים הפשוטים שלנו                 
  projectName: string = '';
  description: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';

  onCancel(): void {
    this.dialogRef.close();
  }
onSubmit(): void {
    if (!this.projectName.trim()) {
      this.errorMessage = 'נא להזין שם פרויקט';
      return;
    }
    this.isLoading = true;
    this.errorMessage = '';
    this.projectsService.createProject({
      teamId: this.data.teamId,
      name: this.projectName,
      description: this.description
    }).subscribe({
      next: () => {
        this.isLoading = false;
        this.toastService.success('הפרויקט נוצר בהצלחה!');
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'שגיאה ביצירת הפרויקט. אנא נסה שוב.';
        this.toastService.error('שגיאה ביצירת הפרויקט');
      }
    }); 
  }

}
