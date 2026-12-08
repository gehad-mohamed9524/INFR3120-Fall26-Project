
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  // Store the user's registration information
  user = {
    name: '',
    email: '',
    password: ''
  };

  errorMessage = signal('');

  // Inject the authentication service and router
  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  // Register a new account
  register() {
    this.errorMessage.set('');

    this.auth.register(this.user).subscribe({
      next: () => {
        // Redirect to login after successful registration
        this.router.navigate(['/login']);
      },
      error: (error) => {
        this.errorMessage.set(
          error.error?.message || 'Unable to register.'
        );
      }
    });
  }
}
