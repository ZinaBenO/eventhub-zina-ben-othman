import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { EventService } from '../../services/event';

@Component({
  selector: 'app-event-details',
  imports: [RouterLink, DatePipe, CurrencyPipe],
  templateUrl: './event-details.html',
  styleUrl: './event-details.less',
})
export class EventDetails {

  private route = inject(ActivatedRoute);
  private eventService = inject(EventService);

  eventId = Number(this.route.snapshot.paramMap.get('id'));

  event = this.eventService.getEventById(this.eventId);
}