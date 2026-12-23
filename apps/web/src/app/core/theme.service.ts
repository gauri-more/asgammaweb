import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';

export const THEMES = ['daylight', 'orbit', 'nebula', 'contrast'] as const;
export const DENSITIES = ['compact', 'comfortable', 'spacious'] as const;

export type Theme = (typeof THEMES)[number];
export type Density = (typeof DENSITIES)[number];

const DEFAULT_THEME: Theme = 'orbit';
const DEFAULT_DENSITY: Density = 'comfortable';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly root = inject(DOCUMENT).documentElement;

  readonly theme = signal(this.loadPreference('gm-theme', THEMES, DEFAULT_THEME));
  readonly density = signal(this.loadPreference('gm-density', DENSITIES, DEFAULT_DENSITY));

  constructor() {
    effect(() => this.applyPreference('theme', this.theme()));
    effect(() => this.applyPreference('density', this.density()));
  }

  private applyPreference(key: 'theme' | 'density', value: string): void {
    this.root.dataset[key] = value;

    try {
      localStorage.setItem(`gm-${key}`, value);
    } catch (error) {
      console.warn(`Unable to save the ${key} preference.`, error);
    }
  }

  private loadPreference<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
    try {
      const savedValue = localStorage.getItem(key);
      return allowed.find((value) => value === savedValue) ?? fallback;
    } catch (error) {
      console.warn(`Unable to load the ${key} preference.`, error);
      return fallback;
    }
  }
}
