import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { TasksService } from '../../../core/services/tasks';
import { ToastService } from '../../../core/services/toast.service';
import { UsersService, User } from '../../../core/services/users.service';

@Component({
  selector: 'app-create-task-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './create-task-dialog.html',
  styleUrls: ['./create-task-dialog.css']
})
export class CreateTaskDialog implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<CreateTaskDialog>);
  private tasksService = inject(TasksService);
  private toastService = inject(ToastService);
  private usersService = inject(UsersService);
  data = inject(MAT_DIALOG_DATA); // projectId

  isLoading = signal<boolean>(false);
  errorMessage = signal<string>('');
  users = signal<User[]>([]);

  taskForm: FormGroup;

  statuses = [
    { value: 'todo', label: 'לביצוע' },
    { value: 'in_progress', label: 'בתהליך' },
    { value: 'done', label: 'הושלם' }
  ];

  priorities = [
    { value: 'low', label: 'נמוכה' },
    { value: 'normal', label: 'בינונית' },
    { value: 'high', label: 'גבוהה' }
  ];

  constructor() {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      status: ['todo', Validators.required],
      priority: ['normal'],
      dueDate: [null],
      assigneeId: [null]
    });
  }

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.usersService.getUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        console.log('Users loaded for task assignment:', users);
      },
      error: (error) => {
        console.error('Error loading users:', error);
      }
    });
  }

  onSubmit() {
    if (this.taskForm.valid) {
      this.isLoading.set(true);
      this.errorMessage.set('');

      const taskData = {
        projectId: this.data.projectId,
        title: this.taskForm.value.title,
        description: this.taskForm.value.description || undefined,
        status: this.taskForm.value.status,
        priority: this.taskForm.value.priority,
        dueDate: this.taskForm.value.dueDate ? 
          new Date(this.taskForm.value.dueDate).toISOString().split('T')[0] : undefined,
        assigneeId: this.taskForm.value.assigneeId || undefined
      };

      this.tasksService.createTask(taskData).subscribe({
        next: (task) => {
          this.isLoading.set(false);
          this.toastService.success('המשימה נוצרה בהצלחה!');
          this.dialogRef.close(task);
        },
        error: (error) => {
          this.isLoading.set(false);
          this.errorMessage.set('שגיאה ביצירת המשימה');
          this.toastService.error('שגיאה ביצירת המשימה');
          console.error('Error creating task:', error);
        }
      });
    }
  }

  onCancel() {
    this.dialogRef.close();
  }
}
