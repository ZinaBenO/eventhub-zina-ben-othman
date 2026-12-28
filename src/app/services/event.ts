import { Injectable, signal, computed } from '@angular/core';
import { Event } from '../models/event';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  private events: Event[] = [
    {
      id: 1,
      title: 'Tech Innovation Summit',
      category: 'Technology',
      date: '2027-02-15',
      place: 'Tunis, Tunisia',
      price: 50,
      imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87',
      description: 'Discover the latest innovations in technology and meet industry professionals.'
    },
    {
      id: 2,
      title: 'Jazz Night',
      category: 'Music',
      date: '2027-02-20',
      place: 'Sidi Bou Said, Tunisia',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81',
      description: 'Enjoy an unforgettable evening of live jazz music.'
    },
    {
      id: 3,
      title: 'Startup Networking Day',
      category: 'Business',
      date: '2027-03-05',
      place: 'Sousse, Tunisia',
      price: 30,
      imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4',
      description: 'Connect with entrepreneurs, investors and ambitious startups.'
    },
    {
      id: 4,
      title: 'Web Development Workshop',
      category: 'Technology',
      date: '2027-03-12',
      place: 'Ariana, Tunisia',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
      description: 'Learn modern web development techniques through practical exercises.'
    },
    {
      id: 5,
      title: 'Classical Music Festival',
      category: 'Music',
      date: '2027-03-18',
      place: 'Carthage, Tunisia',
      price: 40,
      imageUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a',
      description: 'Experience a beautiful celebration of classical music.'
    },
    {
      id: 6,
      title: 'Entrepreneurship Conference',
      category: 'Business',
      date: '2027-04-02',
      place: 'Monastir, Tunisia',
      price: 25,
      imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2',
      description: 'Explore entrepreneurship strategies and learn from experienced speakers.'
    }
  ];
  // Favorites management
favorites = signal<number[]>([]);
constructor() {
  const savedFavorites = localStorage.getItem('eventhub-favorites');

  if (savedFavorites) {
    try {
      const parsed: unknown = JSON.parse(savedFavorites);

      if (Array.isArray(parsed)) {
        this.favorites.set(
          parsed.filter((id): id is number => typeof id === 'number')
        );
      }
    } catch {
      localStorage.removeItem('eventhub-favorites');
    }
  }
}

favoriteCount = computed(() => this.favorites().length);

toggleFavorite(eventId: number): void {
  this.favorites.update(currentFavorites => {
    const updatedFavorites = currentFavorites.includes(eventId)
      ? currentFavorites.filter(id => id !== eventId)
      : [...currentFavorites, eventId];

    localStorage.setItem(
      'eventhub-favorites',
      JSON.stringify(updatedFavorites)
    );

    return updatedFavorites;
  });
}

isFavorite(eventId: number): boolean {
  return this.favorites().includes(eventId);
}

  getEvents(): Event[] {
    return this.events;
  }

  getEventById(id: number): Event | undefined {
    return this.events.find(event => event.id === id);
  }
}