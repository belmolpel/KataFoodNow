import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly storageKey = 'foodnow-dark-mode';
  private darkEnabled = false;

  constructor() {
    this.initTheme();
  }

  initTheme(): void {
    const saved = localStorage.getItem(this.storageKey);
    if (saved !== null) {
      this.setDarkMode(saved === 'true');
      return;
    }

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.setDarkMode(prefersDark);
  }


  setDarkMode(enable: boolean): void {
    this.darkEnabled = enable;
    document.documentElement.classList.toggle('ion-palette-dark', enable);
    localStorage.setItem(this.storageKey, String(enable));
  }

  isDarkMode(): boolean {
    return this.darkEnabled;
  }
}