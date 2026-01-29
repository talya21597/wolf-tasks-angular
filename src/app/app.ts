import { Component, signal, inject, computed } from '@angular/core';
import { RouterOutlet, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { Auth } from './core/services/auth';
import { currentUser, isAuthenticated } from './core/state';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule,
    MatSnackBarModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('wolf-tasks-client');
  private authService = inject(Auth);
  private router = inject(Router);
  
  currentUser = currentUser;
  isAuthenticated = isAuthenticated;
  
  userName = computed(() => {
    const user = this.currentUser();
    return user ? user.name : '';
  });
  
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
