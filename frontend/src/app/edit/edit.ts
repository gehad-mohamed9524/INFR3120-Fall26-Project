import { Component, OnInit } from '@angular/core';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StudySession } from '../services/study-session';

@Component({
  selector: 'app-edit',
  imports: [RouterLink, FormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.css'
})
export class Edit implements OnInit {

  // Store the selected study session ID
  id = '';

  // Store the study session information
  session = {
    course: '',
    topic: '',
    date: '',
    time: '',
    location: '',
    organizer: ''
  };

  // Inject the service, router and activated route
  constructor(
    private studySessionService: StudySession,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  // Retrieve the selected study session when the page loads
  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';

    this.studySessionService.getSession(this.id).subscribe({
      next: (data) => {
        this.session = data;
      },
      error: (error) => {
        console.log('Error retrieving study session:', error);
      }
    });
  }

  // Send the updated study session to the backend
  updateSession() {
    this.studySessionService.updateSession(this.id, this.session).subscribe({
      next: () => {
        // Return to the study groups page
        this.router.navigate(['/groups']);
      },
      error: (error) => {
        console.log('Error updating study session:', error);
      }
    });
  }
}