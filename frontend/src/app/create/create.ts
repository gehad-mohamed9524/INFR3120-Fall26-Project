import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StudySession } from '../services/study-session';

@Component({
  selector: 'app-create',
  imports: [RouterLink, FormsModule],
  templateUrl: './create.html',
  styleUrl: './create.css'
})
export class Create {

  // Store the information entered in the form
  session = {
    course: '',
    topic: '',
    date: '',
    time: '',
    location: '',
    organizer: ''
  };

  // Inject the study session service and router
  constructor(
    private studySessionService: StudySession,
    private router: Router
  ) {}

  // Send the new study session to the backend
  createSession() {
    this.studySessionService.createSession(this.session).subscribe({
      next: () => {
        // Navigate to the study groups page
        this.router.navigate(['/groups']);
      },
      error: (error) => {
        console.log('Error creating study session:', error);
      }
    });
  }
}