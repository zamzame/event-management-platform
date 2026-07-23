import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Booking } from '../../models/booking.model';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-my-bookings',
  imports: [CommonModule, FormsModule],
  templateUrl: './my-bookings.html',
})

export class MyBookings implements OnInit {
  private readonly bookingService = inject(BookingService);
  bookings: Booking[] = [];
  filter = 'Upcoming';
  loading = true;
  errorMessage = '';
  successMessage = '';

  ngOnInit(): void {
    this.loadBookings();
  }

  get filteredBookings(): Booking[] {
    const today = new Date().toISOString().slice(0, 10);
    return this.bookings.filter((b) =>
      this.filter === 'Upcoming' ? b.eventDate >= today : b.eventDate < today,
    );
  }

  loadBookings(): void {
    this.loading = true;
    this.bookingService.getBookings('user1').subscribe({
      next: (b) => {
        this.bookings = b;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Bookings could not be loaded.';
        this.loading = false;
      },
    });
  }

  /** Cancels an upcoming booking after confirmation. */ 
  cancelBooking(booking: Booking): void {
    if (!booking.id || !confirm(`Cancel the booking for ${booking.eventTitle}?`)) return;
    this.bookingService.updateBookingStatus(booking.id, 'cancelled').subscribe({
      next: () => {
        booking.status = 'cancelled';
        this.successMessage = 'Booking cancelled successfully.';
      },
      error: () => (this.errorMessage = 'The booking could not be cancelled.'),
    });
  }
}
