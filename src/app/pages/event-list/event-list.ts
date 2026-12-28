
import { Component, signal, computed, inject } from '@angular/core';
import { Event } from '../../models/event';
import { EventCard } from '../../components/event-card/event-card';
import { EventService } from '../../services/event';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.less',
})
export class EventList {

private eventService = inject(EventService);

events: Event[] = this.eventService.getEvents();
  // Available event categories
categories = ['All', 'Technology', 'Music', 'Business'];

// Currently selected category
selectedCategory = signal('All');

// Automatically filters events when the category changes
filteredEvents = computed(() => {
  const category = this.selectedCategory();

  if (category === 'All') {
    return this.events;
  }

  return this.events.filter(event => event.category === category);
});

  // Stores the IDs of favorite events
favorites = signal<number[]>([]);

// Returns the number of favorite events
favoriteCount = signal(0);
// Add or remove an event from favorites
toggleFavorite(eventId: number): void {
  this.favorites.update(currentFavorites => {
    if (currentFavorites.includes(eventId)) {
      return currentFavorites.filter(id => id !== eventId);
    }

    return [...currentFavorites, eventId];
  });

  this.favoriteCount.set(this.favorites().length);
}

// Check whether an event is already a favorite
isFavorite(eventId: number): boolean {
  return this.favorites().includes(eventId);
}

}
