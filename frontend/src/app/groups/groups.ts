
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-groups',
  imports: [RouterLink],
  templateUrl: './groups.html',
  styleUrl: './groups.css'
})
export class Groups {

  // Array to store study sessions
  sessions = [
    {
      course: 'INFR3120U',
      topic: 'Angular Review',
      date: '2026-12-06',
      time: '14:00',
      location: 'Library Room 201',
      organizer: 'Test Student'
    }
  ];

}
