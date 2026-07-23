import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booking } from '../models/booking.model';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/bookings';

  /** Gets bookings for the sample signed-in user. */
  getBookings(userId: string): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}?userId=${userId}`);
  }

  /** Saves a new booking. */
  createBooking(booking: Booking): Observable<Booking> {
    return this.http.post<Booking>(this.apiUrl, booking);
  }

  /** Changes the status of an existing booking. */
  updateBookingStatus(id: string, status: Booking['status']): Observable<Booking> {
    return this.http.patch<Booking>(`${this.apiUrl}/${id}`, { status });
  }
}
