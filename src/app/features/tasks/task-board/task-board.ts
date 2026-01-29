import { Component, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DragDropModule, CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { TasksService } from '../../../core/services/tasks';
import { CommentsService } from '../../../core/services/comments';
import { ToastService } from '../../../core/services/toast.service';
import { UsersService, User } from '../../../core/services/users.service';
import { Task } from '../../../core/models/task.model';
import { CreateTaskDialog } from '../create-task-dialog/create-task-dialog';
import { EditTaskDialog } from '../edit-task-dialog/edit-task-dialog';
import { setCurrentTeam, setCurrentProject } from '../../../core/state';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    DragDropModule
  ],
  templateUrl: './task-board.html',
  styleUrls: ['./task-board.css']
})
export class TaskBoardComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private tasksService = inject(TasksService);
  private dialog = inject(MatDialog);
  private toastService = inject(ToastService);
  private usersService = inject(UsersService);

  teamId = signal<number>(0);
  projectId = signal<number>(0);
  
  isLoading = signal<boolean>(true);
  errorMessage = signal<string>('');
  
  todoTasks = signal<Task[]>([]);
  inProgressTasks = signal<Task[]>([]);
  doneTasks = signal<Task[]>([]);
  usersMap = signal<Map<number, string>>(new Map());

  ngOnInit() {
    // קבלת teamId ו-projectId מה-URL
    this.route.params.subscribe(params => {
      const teamId = +params['teamId'];
      const projectId = +params['projectId'];
      
      this.teamId.set(teamId);
      this.projectId.set(projectId);
      
      // שמירה ב-State הגלובלי
      setCurrentTeam(teamId);
      setCurrentProject(projectId);
      
      this.loadUsers();
      this.loadTasks();
    });
  }

  loadUsers() {
    this.usersService.getUsers().subscribe({
      next: (users) => {
        const map = new Map<number, string>();
        users.forEach(user => map.set(user.id, user.name));
        this.usersMap.set(map);
        console.log('Users loaded for task display:', users);
      },
      error: (error) => {
        console.error('Error loading users:', error);
      }
    });
  }

  getUserName(userId?: number): string {
    if (!userId) return '';
    return this.usersMap().get(userId) || '';
  }

  loadTasks() {
    this.isLoading.set(true);
    this.errorMessage.set('');
    
    this.tasksService.getTasks(this.projectId()).subscribe({
      next: (tasks) => {
        // חלוקת המשימות לפי סטטוס
        this.todoTasks.set(tasks.filter(t => t.status === 'todo'));
        this.inProgressTasks.set(tasks.filter(t => t.status === 'in_progress'));
        this.doneTasks.set(tasks.filter(t => t.status === 'done'));
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading tasks:', err);
        this.isLoading.set(false);
        this.errorMessage.set('שגיאה בטעינת המשימות. נסה שנית.');
        this.toastService.error('שגיאה בטעינת המשימות');
      }
    });
  }

  openCreateTaskDialog() {
    const dialogRef = this.dialog.open(CreateTaskDialog, {
      width: '600px',
      data: { projectId: this.projectId() },
      direction: 'rtl'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadTasks(); // רענן את הלוח
      }
    });
  }

  openEditTaskDialog(task: Task) {
    const dialogRef = this.dialog.open(EditTaskDialog, {
      width: '700px',
      data: { task },
      direction: 'rtl'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadTasks(); // רענן את הלוח
      }
    });
  }

  deleteTask(taskId: number) {
    if (confirm('האם אתה בטוח שברצונך למחוק משימה זו?')) {
      this.tasksService.deleteTask(taskId).subscribe({
        next: () => {
          this.toastService.success('המשימה נמחקה בהצלחה');
          this.loadTasks();
        },
        error: (err) => {
          console.error('Error deleting task:', err);
          this.toastService.error('שגיאה במחיקת המשימה');
        }
      });
    }
  }

  goBack() {
    // חזרה לרשימת הפרויקטים
    this.router.navigate(['/teams', this.teamId(), 'projects']);
  }

  // Drag & Drop
  onTaskDrop(event: CdkDragDrop<Task[]>, newStatus: string) {
    const task = event.item.data as Task;
    
    if (event.previousContainer === event.container) {
      // אותה עמודה - רק סידור מחדש
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      // עמודה אחרת - העברה וסידור
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
      
      // עדכון הסטטוס בשרת
      this.tasksService.updateTask(task.id, { status: newStatus as any }).subscribe({
        next: () => {
          this.toastService.success('הסטטוס עודכן בהצלחה');
          console.log(`Task ${task.id} moved to ${newStatus}`);
        },
        error: (err) => {
          console.error('Error updating task status:', err);
          this.toastService.error('שגיאה בעדכון הסטטוס');
          // במקרה של שגיאה, טען מחדש את המשימות
          this.loadTasks();
        }
      });
    }
  }
}
