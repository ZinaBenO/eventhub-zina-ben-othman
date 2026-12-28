import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { EventService } from '../../services/event';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.less',
})
export class Header {
  private eventService = inject(EventService);

  favoriteCount = this.eventService.favoriteCount;
}