import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppShell } from './core/layout/components/app-shell/app-shell';

@Component({
  host: { class: 'block h-full' },
  imports: [AppShell, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
