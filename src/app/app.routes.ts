import { Routes } from '@angular/router';
import { Events } from './pages/events/events';
import { EventDetails } from './pages/event-details/event-details';
import { Booking } from './pages/booking/booking';
import { MyBookings } from './pages/my-bookings/my-bookings';
import { Profile } from './pages/profile/profile';
export const routes: Routes = [
  { path: 'events', component: Events },
  { path: 'events/:id', component: EventDetails },
  { path: 'booking/:id', component: Booking },
  { path: 'my-bookings', component: MyBookings },
  { path: 'profile', component: Profile },
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: '**', redirectTo: 'events' },
];
