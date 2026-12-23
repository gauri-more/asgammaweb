import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';

export const THEMES = ['daylight', 'orbit', 'nebula', 'contrast'] as const;
export const DENSITIES = ['compact', 'comfortable', 'spacious'] as const;
export type Theme = (typeof THEMES)[number];
export type Density = (typeof DENSITIES)[number];

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private root = inject(DOCUMENT).documentElement;
  readonly theme = signal<Theme>(this.load('gm-theme', THEMES, 'orbit'));
  readonly density = signal<Density>(this.load('gm-density', DENSITIES, 'comfortable'));

  constructor() {
    effect(() => this.apply('theme', this.theme()));
    effect(() => this.apply('density', this.density()));
  }

  private apply(key: 'theme' | 'density', value: string) {
    this.root.dataset[key] = value;
    try { localStorage.setItem(`gm-${key}`, value); } catch {}
  }

  private load<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
    try {
      const v = localStorage.getItem(key) as T;
      return allowed.includes(v) ? v : fallback;
    } catch { return fallback; }
  }
}
