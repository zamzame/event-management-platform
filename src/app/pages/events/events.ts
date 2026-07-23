import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EventItem } from '../../models/event.model';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-events',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './events.html',
})

export class Events implements OnInit {
  private readonly eventService = inject(EventService);
  events: EventItem[] = [];
  loading = true;
  errorMessage = '';
  searchText = '';
  selectedCategory = 'All';
  selectedDate = 'All';
  selectedPrice = 'All';
  sortBy = 'date';
  favorites: string[] = JSON.parse(localStorage.getItem('favorites') ?? '[]');

  ngOnInit(): void {
    this.eventService.getEvents().subscribe({
      next: (events) => {
        this.events = events;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Events could not be loaded. Make sure json-server is running.';
        this.loading = false;
      },
    });
  }

  /** Returns events after search, filters, and sorting. */
  get filteredEvents(): EventItem[] {
    const today = new Date();
    const endOfWeek = new Date(today);
    endOfWeek.setDate(today.getDate() + 7);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    return this.events
      .filter((event) => {
        const eventDate = new Date(`${event.date}T00:00:00`);
        const lowestPrice = Math.min(...event.ticketTypes.map((ticket) => ticket.price));
        const matchesSearch = event.title.toLowerCase().includes(this.searchText.toLowerCase());
        const matchesCategory =
          this.selectedCategory === 'All' || event.category === this.selectedCategory;
        const matchesDate =
          this.selectedDate === 'All' ||
          (this.selectedDate === 'Upcoming' && eventDate >= today) ||
          (this.selectedDate === 'This Week' && eventDate >= today && eventDate <= endOfWeek) ||
          (this.selectedDate === 'This Month' && eventDate >= today && eventDate <= endOfMonth);
        const matchesPrice =
          this.selectedPrice === 'All' ||
          (this.selectedPrice === 'Free' && lowestPrice === 0) ||
          (this.selectedPrice === 'Under $50' && lowestPrice > 0 && lowestPrice < 50) ||
          (this.selectedPrice === '$50+' && lowestPrice >= 50);
        return matchesSearch && matchesCategory && matchesDate && matchesPrice;
      })
      .sort((a, b) =>
        this.sortBy === 'price'
          ? this.lowestPrice(a) - this.lowestPrice(b)
          : a.date.localeCompare(b.date),
      );
  }

  lowestPrice(event: EventItem): number {
    return Math.min(...event.ticketTypes.map((ticket) => ticket.price));
  }

  /** Adds or removes an event from local favourites. */
  toggleFavorite(id: string): void {
    this.favorites = this.favorites.includes(id)
      ? this.favorites.filter((item) => item !== id)
      : [...this.favorites, id];
    localStorage.setItem('favorites', JSON.stringify(this.favorites));
  }
}
