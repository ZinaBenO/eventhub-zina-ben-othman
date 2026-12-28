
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


favorites = this.eventService.favorites;
favoriteCount = this.eventService.favoriteCount;
// Add or remove an event from favorites
toggleFavorite(eventId: number): void {
  this.eventService.toggleFavorite(eventId);
}

isFavorite(eventId: number): boolean {
  return this.eventService.isFavorite(eventId);
}

}
