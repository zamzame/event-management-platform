import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isDarkMode = signal(localStorage.getItem('theme') === 'dark');

  constructor() {
    this.applyTheme();
  }

  /** Switches between light and dark mode. */
  toggleTheme(): void {
    this.isDarkMode.update((value) => !value);
    localStorage.setItem('theme', this.isDarkMode() ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme(): void {
    document.body.classList.toggle('dark-theme', this.isDarkMode());
  }
}
