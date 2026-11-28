import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-coming-soon-page',
  templateUrl: './coming-soon-page.html',
})
export class ComingSoonPage {
  private readonly router = inject(Router);

  protected readonly path = computed(
    () => this.router.lastSuccessfulNavigation()?.finalUrl?.toString() ?? this.router.url,
  );
}
