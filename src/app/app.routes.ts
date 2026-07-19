import { Routes } from '@angular/router';
import { Events } from './pages/events/events';
import { Profile } from './pages/profile/profile';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: Events },
  { path: 'profile', component: Profile },
  { path: '**', redirectTo: 'events' },
];
