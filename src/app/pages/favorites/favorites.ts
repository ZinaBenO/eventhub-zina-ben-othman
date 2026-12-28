import { Component, computed, inject } from '@angular/core';
import { EventCard } from '../../components/event-card/event-card';
import { EventService } from '../../services/event';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-favorites',
  imports: [EventCard, RouterLink],
  templateUrl: './favorites.html',
  styleUrl: './favorites.less',
})
export class Favorites {
  private eventService = inject(EventService);

  favoriteEvents = computed(() => {
    const favoriteIds = this.eventService.favorites();

    return this.eventService.getEvents().filter(event =>
      favoriteIds.includes(event.id)
    );
  });

  toggleFavorite(eventId: number): void {
    this.eventService.toggleFavorite(eventId);
  }

  isFavorite(eventId: number): boolean {
    return this.eventService.isFavorite(eventId);
  }
}