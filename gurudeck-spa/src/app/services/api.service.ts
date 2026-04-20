import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBaseUrl;

  getUsers() {
    return this.http.get(`${this.baseUrl}/users`);
  }

  getReports() {
    return this.http.get(`${this.baseUrl}/reports`);
  }
}