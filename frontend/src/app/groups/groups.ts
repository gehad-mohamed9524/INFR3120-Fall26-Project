
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudySession } from '../services/study-session';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-groups',
  imports: [RouterLink],
  templateUrl: './groups.html',
  styleUrl: './groups.css'
})
export class Groups implements OnInit {

  // Array to store study sessions from the backend
  sessions: any[] = [];

  constructor(
    private studySessionService: StudySession,
    private cdr: ChangeDetectorRef,
    public auth: Auth
  ) {}

  // Retrieve study sessions when the page loads
  ngOnInit() {
    this.studySessionService.getSessions().subscribe({
      next: (data) => {
        this.sessions = data;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.log('Error retrieving study sessions:', error);
      }
    });
  }

  // Delete the selected study session
  deleteSession(id: string) {

    if (!this.auth.isLoggedIn()) {
      return;
    }

    if (!confirm('Are you sure you want to delete this session?')) {
      return;
    }

    this.studySessionService.deleteSession(id).subscribe({
      next: () => {
        this.ngOnInit();
      },
      error: (error) => {
        console.log('Error deleting study session:', error);
      }
    });
  }
}
