import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h1>GuruDeck SPA</h1>

    <ng-container *ngIf="auth.isAuthenticated$ | async; else loggedOut">
      <p>You are logged in.</p>
      <p><a routerLink="/users">Go to Users</a></p>
      <p><a routerLink="/reports">Go to Reports</a></p>
      <button (click)="logout()">Log out</button>
    </ng-container>

    <ng-template #loggedOut>
      <p>You are not logged in.</p>
      <button (click)="login()">Log in</button>
    </ng-template>
  `
})
export class HomeComponent {
  auth = inject(AuthService);

  login() {
    this.auth.loginWithRedirect();
  }

  logout() {
    this.auth.logout({
      logoutParams: {
        returnTo: window.location.origin
      }
    });
  }
}