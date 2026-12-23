import { Component, inject } from '@angular/core';
import { DENSITIES, THEMES, ThemeService } from './theme.service';
import type { Density, Theme } from './theme.service';

@Component({
  selector: 'gm-theme-picker',
  template: `
    <div class="setting">
      <h3 id="theme-label">Color theme</h3>
      <div class="choices" role="group" aria-labelledby="theme-label">
        @for (option of themeOptions; track option.value) {
          <button
            class="button choice"
            type="button"
            [attr.aria-pressed]="ui.theme() === option.value"
            (click)="ui.theme.set(option.value)"
          >
            {{ option.label }}
          </button>
        }
      </div>
    </div>

    <div class="setting">
      <h3 id="density-label">Interface density</h3>
      <div class="choices" role="group" aria-labelledby="density-label">
        @for (option of densityOptions; track option.value) {
          <button
            class="button choice"
            type="button"
            [attr.aria-pressed]="ui.density() === option.value"
            (click)="ui.density.set(option.value)"
          >
            {{ option.label }}
          </button>
        }
      </div>
    </div>
  `,
  styles: `
    .setting + .setting {
      margin-top: calc(var(--gm-space-unit) * 1.25);
    }

    h3 {
      margin-bottom: 0.6rem;
      font: 700 0.8rem var(--gm-font-body);
    }

    .choices {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .choice {
      min-height: 2.5rem;
      padding-inline: 0.8rem;
      font-size: 0.85rem;
    }

    .choice[aria-pressed='true'] {
      border-color: var(--gm-color-accent);
      background: var(--gm-color-accent-soft);
    }
  `,
})
export class ThemePicker {
  protected readonly ui = inject(ThemeService);
  protected readonly themeOptions: { value: Theme; label: string }[] = [
    { value: THEMES[0], label: 'Daylight' },
    { value: THEMES[1], label: 'Orbit' },
    { value: THEMES[2], label: 'Nebula' },
    { value: THEMES[3], label: 'Contrast' },
  ];
  protected readonly densityOptions: { value: Density; label: string }[] = [
    { value: DENSITIES[0], label: 'Compact' },
    { value: DENSITIES[1], label: 'Comfortable' },
    { value: DENSITIES[2], label: 'Spacious' },
  ];
}
