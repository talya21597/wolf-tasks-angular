import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatGridListModule } from '@angular/material/grid-list';
import { Teams } from '../../../core/services/teams';
import { currentUser } from '../../../core/state';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatGridListModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private router = inject(Router);
  private teamsService = inject(Teams);
  
  currentUser = currentUser;
  teamsCount = signal<number>(0);
  isLoading = signal<boolean>(true);

  ngOnInit() {
    this.loadStats();
  }

  loadStats() {
    this.teamsService.getTeams().subscribe({
      next: (teams) => {
        this.teamsCount.set(teams.length);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  goToTeams() {
    this.router.navigate(['/teams']);
  }
}
