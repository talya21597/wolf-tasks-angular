import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { Auth } from '../../../core/services/auth';
import { ToastService } from '../../../core/services/toast.service';
import { RegisterRequest } from '../../../core/models/user.model';

@Component({
  selector: 'app-register',
  imports: [
    FormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatIconModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  private readonly authService = inject(Auth);
  private readonly router = inject(Router);
  private readonly toastService = inject(ToastService);

  name = '';
  email = '';
  password = '';
  hidePassword = true;
  errorMessage = signal<string>('');
  isLoading = signal<boolean>(false);

  onSubmit() {
    if (!this.name || !this.email || !this.password) {
      this.errorMessage.set('נא למלא את כל השדות');
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage.set('הסיסמה חייבת להכיל לפחות 6 תווים');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    const registerData: RegisterRequest = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.authService.register(registerData).subscribe({
      next: (response) => {
        this.isLoading.set(false);
        this.toastService.success('נרשמת בהצלחה!');
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.isLoading.set(false);
        if (error.status === 409) {
          this.errorMessage.set('האימייל כבר קיים במערכת');
          this.toastService.error('האימייל כבר קיים במערכת');
        } else if (error.status === 400) {
          this.errorMessage.set('נתונים לא תקינים. בדוק את הפרטים');
          this.toastService.error('נתונים לא תקינים');
        } else {
          this.errorMessage.set('שגיאה בהרשמה. נסה שוב');
          this.toastService.error('שגיאה בהרשמה');
        }
      }
    });
  }
}
