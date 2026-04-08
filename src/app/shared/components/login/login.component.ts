import { Component, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private router = inject(Router);

  email = signal('');
  password = signal('');
  errorMessage = signal('');

  isValidEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }

  onLogin() {
    if (!this.email() || !this.password()) {
      this.errorMessage.set('Please fill in all fields.');
      return;
    }
    if (!this.isValidEmail(this.email())) {
      this.errorMessage.set('Please enter a valid email address.');
      return;
    }
    this.errorMessage.set('');
    // TODO: Connect to auth service
    console.log('Logging in with', this.email(), this.password());
    this.router.navigate(['/admin']);
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
