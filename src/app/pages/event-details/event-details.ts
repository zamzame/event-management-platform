import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EventItem } from '../../models/event.model';
import { EventService } from '../../services/event.service';
@Component({
  selector: 'app-event-details',
  imports: [CommonModule, RouterLink],
  templateUrl: './event-details.html',
})

export class EventDetails implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly eventService = inject(EventService);
  event?: EventItem;
  loading = true;
  errorMessage = '';
  
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.eventService.getEventById(id).subscribe({
      next: (event) => {
        this.event = event;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Event details could not be loaded.';
        this.loading = false;
      },
    });
  }
}
