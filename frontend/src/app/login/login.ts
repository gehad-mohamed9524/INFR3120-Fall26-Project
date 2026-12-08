
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  // Store the user's login credentials
  credentials = {
    email: '',
    password: ''
  };

  errorMessage = signal('');

  // Inject the authentication service and router
  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  // Authenticate the user
  login() {
    this.errorMessage.set('');

    this.auth.login(this.credentials).subscribe({
      next: () => {
        this.router.navigate(['/groups']);
      },
      error: (error) => {
        this.errorMessage.set(
          error.error?.message || 'Unable to log in.'
        );
      }
    });
  }
}
