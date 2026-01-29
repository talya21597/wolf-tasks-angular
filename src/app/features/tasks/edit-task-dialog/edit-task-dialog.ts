import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { TasksService } from '../../../core/services/tasks';
import { CommentsService } from '../../../core/services/comments';
import { ToastService } from '../../../core/services/toast.service';
import { UsersService, User } from '../../../core/services/users.service';
import { Task } from '../../../core/models/task.model';
import { Comment } from '../../../core/models/comment.model';

@Component({
  selector: 'app-edit-task-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTabsModule,
    MatIconModule
  ],
  templateUrl: './edit-task-dialog.html',
  styleUrls: ['./edit-task-dialog.css']
})
export class EditTaskDialog implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<EditTaskDialog>);
  private tasksService = inject(TasksService);
  private commentsService = inject(CommentsService);
  private toastService = inject(ToastService);
  private usersService = inject(UsersService);
  data: { task: Task } = inject(MAT_DIALOG_DATA);

  isLoading = signal<boolean>(false);
  errorMessage = signal<string>('');
  
  comments = signal<Comment[]>([]);
  newCommentText = signal<string>('');
  isLoadingComments = signal<boolean>(false);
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
    const task = this.data.task;
    this.taskForm = this.fb.group({
      title: [task.title, [Validators.required, Validators.minLength(3)]],
      description: [task.description || ''],
      status: [task.status, Validators.required],
      priority: [task.priority || 'normal'],
      dueDate: [task.dueDate ? new Date(task.dueDate) : null],
      assigneeId: [task.assigneeId || null]
    });
  }

  ngOnInit() {
    this.loadComments();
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

  loadComments() {
    this.isLoadingComments.set(true);
    this.commentsService.getComments(this.data.task.id).subscribe({
      next: (comments) => {
        this.comments.set(comments);
        this.isLoadingComments.set(false);
      },
      error: (error) => {
        console.error('Error loading comments:', error);
        this.isLoadingComments.set(false);
      }
    });
  }

  addComment() {
    const text = this.newCommentText().trim();
    if (!text) return;

    this.commentsService.createComment({
      taskId: this.data.task.id,
      body: text
    }).subscribe({
      next: (comment) => {
        this.comments.update(comments => [...comments, comment]);
        this.newCommentText.set('');
        this.toastService.success('התגובה נוספה בהצלחה');
      },
      error: (error) => {
        console.error('Error adding comment:', error);
        this.toastService.error('שגיאה בהוספת התגובה');
      }
    });
  }

  onSubmit() {
    if (this.taskForm.valid) {
      this.isLoading.set(true);
      this.errorMessage.set('');

      const taskData = {
        title: this.taskForm.value.title,
        description: this.taskForm.value.description || undefined,
        status: this.taskForm.value.status,
        priority: this.taskForm.value.priority,
        due_date: this.taskForm.value.dueDate ? 
          new Date(this.taskForm.value.dueDate).toISOString().split('T')[0] : undefined,
        assignee_id: this.taskForm.value.assigneeId || null
      };

      this.tasksService.updateTask(this.data.task.id, taskData).subscribe({
        next: (task) => {
          this.isLoading.set(false);
          this.toastService.success('המשימה עודכנה בהצלחה!');
          this.dialogRef.close(task);
        },
        error: (error) => {
          this.isLoading.set(false);
          this.errorMessage.set('שגיאה בעדכון המשימה');
          this.toastService.error('שגיאה בעדכון המשימה');
          console.error('Error updating task:', error);
        }
      });
    }
  }

  onCancel() {
    this.dialogRef.close();
  }
}
