import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EventItem, TicketType } from '../../models/event.model';
import { Booking as BookingModel, SelectedTicket } from '../../models/booking.model';
import { EventService } from '../../services/event.service';
import { BookingService } from '../../services/booking.service';
@Component({
  selector: 'app-booking',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './booking.html',
})

export class Booking implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly eventService = inject(EventService);
  private readonly bookingService = inject(BookingService);
  private readonly fb = inject(FormBuilder);
  event?: EventItem;
  currentStep = 1;
  selectedTypeId = '';
  quantity = 1;
  loading = true;
  submitting = false;
  errorMessage = '';
  referenceNumber = '';
  attendeeForm = this.fb.group({ attendees: this.fb.array([]) });
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.eventService.getEventById(id).subscribe({
      next: (event) => {
        this.event = event;
        this.selectedTypeId = event.ticketTypes[0]?.id ?? '';
        this.updateAttendeeForms();
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'The booking page could not be loaded.';
        this.loading = false;
      },
    });
  }

  get attendees(): FormArray {
    return this.attendeeForm.controls.attendees;
  }

  get selectedTicketType(): TicketType | undefined {
    return this.event?.ticketTypes.find((t) => t.id === this.selectedTypeId);
  }

  get totalAmount(): number {
    return (this.selectedTicketType?.price ?? 0) * this.quantity;
  }

  updateAttendeeForms(): void {
    while (this.attendees.length < this.quantity)
      this.attendees.push(
        this.fb.group({
          name: ['', Validators.required],
          email: ['', [Validators.required, Validators.email]],
          phone: ['', [Validators.required, Validators.pattern(/^\d{10,15}$/)]],
        }),
      );
    while (this.attendees.length > this.quantity)
      this.attendees.removeAt(this.attendees.length - 1);
  }

  changeQuantity(value: string): void {
    this.quantity = Number(value);
    this.updateAttendeeForms();
  }

  nextStep(): void {
    if (this.currentStep === 1 && this.selectedTicketType) this.currentStep = 2;
    else if (this.currentStep === 2) {
      this.attendeeForm.markAllAsTouched();
      if (this.attendeeForm.valid) this.currentStep = 3;
    }
  }

  previousStep(): void {
    if (this.currentStep > 1) this.currentStep--;
  }

  /** Saves the completed booking. */ 
  confirmBooking(): void {
    if (!this.event || !this.selectedTicketType || this.attendeeForm.invalid) return;
    this.submitting = true;
    const ticket: SelectedTicket = {
      type: this.selectedTicketType.name,
      quantity: this.quantity,
      price: this.selectedTicketType.price,
    };
    this.referenceNumber = `BK${Date.now().toString().slice(-8)}`;
    const booking: BookingModel = {
      userId: 'user1',
      eventId: this.event.id,
      eventTitle: this.event.title,
      eventDate: this.event.date,
      tickets: [ticket],
      attendees: this.attendees.getRawValue(),
      totalAmount: this.totalAmount,
      status: 'confirmed',
      bookingDate: new Date().toISOString().slice(0, 10),
      referenceNumber: this.referenceNumber,
    };
    this.bookingService.createBooking(booking).subscribe({
      next: () => {
        this.currentStep = 4;
        this.submitting = false;
      },
      error: () => {
        this.errorMessage = 'The booking could not be saved. Please try again.';
        this.submitting = false;
      },
    });
  }
}
