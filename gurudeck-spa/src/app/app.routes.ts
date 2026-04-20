import { Routes } from '@angular/router';
import { authGuardFn } from '@auth0/auth0-angular';

import { HomeComponent } from './pages/home.component';
import { UsersComponent } from './pages/users.component';
import { ReportsComponent } from './pages/reports.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'users',
    component: UsersComponent,
    canActivate: [authGuardFn]
  },
  {
    path: 'reports',
    component: ReportsComponent,
    canActivate: [authGuardFn]
  },
  {
    path: '**',
    redirectTo: ''
  }
];