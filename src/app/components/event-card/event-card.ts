import { Component, input, output } from '@angular/core';
import { DatePipe, CurrencyPipe } from '@angular/common';
import {RouterLink} from '@angular/router';
import { Event } from '../../models/event';


@Component({
  selector: 'app-event-card',
  imports: [DatePipe, CurrencyPipe, RouterLink],
  templateUrl: './event-card.html',
  styleUrl: './event-card.less',
})
export class EventCard {

  event = input.required<Event>();

  isFavorite = input<boolean>(false);

  favoriteToggled = output<number>();

  toggleFavorite(): void {
    this.favoriteToggled.emit(this.event().id);
  }
}