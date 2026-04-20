import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Reports</h2>
    <button (click)="load()">Load /reports</button>

    <pre *ngIf="data">{{ data | json }}</pre>
    <p *ngIf="error">{{ error }}</p>
  `
})
export class ReportsComponent {
  private api = inject(ApiService);

  data: unknown;
  error = '';

  load() {
    this.error = '';
    this.api.getReports().subscribe({
      next: (res) => (this.data = res),
      error: (err) => (this.error = `Request failed: ${err.status} ${err.statusText}`)
    });
  }
}