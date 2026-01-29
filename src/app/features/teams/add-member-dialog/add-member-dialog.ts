import { Component, inject, OnInit, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms'; // חובה בשביל ngModel
import { Teams } from '../../../core/services/teams';
import { UsersService, User } from '../../../core/services/users.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-member-dialog',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    MatDialogModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatSelectModule, 
    MatButtonModule
  ],
  templateUrl: './add-member-dialog.html',
})
export class AddMemberDialog implements OnInit {
  private readonly teamsService = inject(Teams);
  private readonly usersService = inject(UsersService);
  public readonly dialogRef = inject(MatDialogRef<AddMemberDialog>);
  public data = inject(MAT_DIALOG_DATA); // מקבל את ה-teamId מהמסך הקודם

  // המשתנים הפשוטים שלנו
  userId: number | null = null;
  role: string = 'member';
  isLoading = false;
  users = signal<User[]>([]);

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.usersService.getUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        console.log('Users loaded:', users);
      },
      error: (error) => {
        console.error('Error loading users:', error);
      }
    });
  }

  onSubmit(): void {
    if (!this.userId) return;

    this.isLoading = true;
    this.teamsService.addMember(this.data.teamId, this.userId, this.role).subscribe({
      next: () => this.dialogRef.close(true),
      error: () => {
        this.isLoading = false;
        alert('שגיאה בהוספת חבר');
      }
    });
  }
}