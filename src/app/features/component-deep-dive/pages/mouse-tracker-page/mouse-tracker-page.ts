import { Component } from '@angular/core';
import { TrackMouse } from '../../directives/track-mouse';

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [TrackMouse],
  selector: 'app-mouse-tracker-page',
  templateUrl: './mouse-tracker-page.html',
})
export class MouseTrackerPage {}
