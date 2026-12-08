
import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { Auth } from './services/auth';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  protected readonly title = signal('frontend');

  // Access the authentication service
  auth = inject(Auth);

  // Access the Angular router
  private router = inject(Router);

  // Log out and return to the homepage
  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
