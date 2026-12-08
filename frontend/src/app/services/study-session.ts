import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './auth';
@Injectable({
  providedIn: 'root'
})
export class StudySession {

  // Backend API address
  private apiUrl = `${API_URL}/sessions`;

  // Inject HttpClient to communicate with the backend
  constructor(private http: HttpClient) {}

  // Retrieve all study sessions
  getSessions() {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Retrieve a specific study session
  getSession(id: string) {
    return this.http.get<any>(this.apiUrl + '/' + id);
  }

  // Create a new study session
  createSession(session: any) {
    return this.http.post(this.apiUrl, session);
  }

  // Update an existing study session
  updateSession(id: string, session: any) {
    return this.http.put(this.apiUrl + '/' + id, session);
  }

  // Delete a study session
  deleteSession(id: string) {
    return this.http.delete(this.apiUrl + '/' + id);
  }
}