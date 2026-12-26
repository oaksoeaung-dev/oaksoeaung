import { inject, Service, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

const APP_NAME = 'Oak Soe Aung';

@Service()
export class PageTitle extends TitleStrategy {
  readonly #title = inject(Title);
  readonly #page = signal<string | undefined>(undefined);

  readonly page = this.#page.asReadonly();

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.set(this.buildTitle(snapshot));
  }

  set(page: string | undefined): void {
    this.#page.set(page);
    this.#title.setTitle(page ? `${page} · ${APP_NAME}` : APP_NAME);
  }
}
