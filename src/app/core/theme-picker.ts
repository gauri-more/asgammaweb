import { Component, inject } from '@angular/core';
import { DENSITIES, THEMES, ThemeService } from './theme.service';

@Component({
  selector: 'gm-theme-picker',
  template: `
    <h3>Theme</h3>
    <div role="group" aria-label="Theme">
      @for (t of themes; track t) {
        <button class="btn" [attr.aria-pressed]="ui.theme() === t" (click)="ui.theme.set(t)">{{ t }}</button>
      }
    </div>
    <h3>Density</h3>
    <div role="group" aria-label="Density">
      @for (d of densities; track d) {
        <button class="btn" [attr.aria-pressed]="ui.density() === d" (click)="ui.density.set(d)">{{ d }}</button>
      }
    </div>`,
  styles: `div{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:var(--gm-space)} button{text-transform:capitalize}`,
})
export class ThemePicker {
  protected ui = inject(ThemeService);
  protected themes = THEMES;
  protected densities = DENSITIES;
}
