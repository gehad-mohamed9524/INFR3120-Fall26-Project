
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudySession } from '../services/study-session';

@Component({
  selector: 'app-groups',
  imports: [RouterLink],
  templateUrl: './groups.html',
  styleUrl: './groups.css'
})
export class Groups implements OnInit {

  // Array to store study sessions from the backend
  sessions: any[] = [];

  // Inject the study session service and change detector
  constructor(
    private studySessionService: StudySession,
    private cdr: ChangeDetectorRef
  ) {}

  // Retrieve study sessions when the page loads
  ngOnInit() {
    this.studySessionService.getSessions().subscribe({
      next: (data) => {
        this.sessions = data;

        // Notify Angular to refresh the displayed sessions
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.log('Error retrieving study sessions:', error);
      }
    });
  }

  // Delete the selected study session
  deleteSession(id: string) {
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
