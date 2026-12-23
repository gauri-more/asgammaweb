import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ThemePicker } from './core/theme-picker';
import { ThemeService } from './core/theme.service';

@Component({
  selector: 'gm-root',
  imports: [RouterLink, RouterOutlet, ThemePicker],
  host: {
    '(document:keydown.escape)': 'closeSettings()',
  },
  template: `
    <header class="site-header">
      <div class="container header-content">
        <a class="brand" routerLink="/" aria-label="ASGamma home">
          <img src="logo.png" alt="ASGamma" width="150" height="42" />
        </a>

        <nav class="main-nav" aria-label="Main navigation">
          <a routerLink="/" fragment="capabilities">Capabilities</a>
          <a routerLink="/about">About us</a>
          <a routerLink="/contact">Contact us</a>
        </nav>

        <button
          class="button button--quiet settings-toggle"
          type="button"
          aria-controls="settings-panel"
          [attr.aria-expanded]="settingsOpen()"
          [attr.aria-label]="'Display settings, current theme ' + theme.theme()"
          (click)="settingsOpen.update((open) => !open)"
        >
          <span aria-hidden="true">◐</span>
          <span>Display</span>
        </button>
      </div>

      <aside
        id="settings-panel"
        class="settings-panel container"
        aria-label="Display settings"
        [hidden]="!settingsOpen()"
      >
        <gm-theme-picker />
      </aside>
    </header>

    <main>
      <router-outlet />
    </main>

    <footer class="site-footer">
      <div class="container footer-content">
        <a class="footer-brand" routerLink="/">ASGamma</a>
        <nav class="footer-nav" aria-label="Footer navigation">
          <a routerLink="/about">About</a>
          <a routerLink="/contact">Contact</a>
        </nav>
        <p>Thoughtful software, built for what comes next.</p>
        <span>&copy; {{ currentYear }} ASGamma</span>
      </div>
    </footer>
  `,
  styles: `
    :host {
      display: block;
      min-height: 100vh;
    }

    .site-header {
      position: sticky;
      z-index: 5;
      top: 0;
      border-bottom: 1px solid var(--gm-color-border);
      background: color-mix(in srgb, var(--gm-color-background) 88%, transparent);
      backdrop-filter: blur(16px);
    }

    .header-content {
      display: flex;
      min-height: 5rem;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
    }

    .brand {
      flex: 0 0 auto;
      border-radius: var(--gm-radius-sm);
      background: #fff;
      line-height: 0;
    }

    .brand img {
      width: 9rem;
      height: auto;
    }

    .main-nav {
      display: flex;
      align-items: center;
      gap: clamp(1rem, 3vw, 2.25rem);
    }

    .main-nav a,
    .footer-brand {
      font-size: 0.9rem;
      font-weight: 700;
      text-decoration: none;
    }

    .main-nav a {
      color: var(--gm-color-muted);
      transition: color 160ms ease;
    }

    .main-nav a:hover {
      color: var(--gm-color-text);
    }

    .settings-toggle {
      flex: 0 0 auto;
      padding-inline: 0.9rem;
    }

    .settings-panel {
      position: absolute;
      top: calc(100% + 0.5rem);
      right: var(--gm-page-gutter);
      width: min(22rem, calc(100% - 2 * var(--gm-page-gutter)));
      margin: 0;
      padding: calc(var(--gm-space-unit) * 1.25);
      border: 1px solid var(--gm-color-border);
      border-radius: var(--gm-radius-md);
      background: var(--gm-color-surface);
      box-shadow: var(--gm-shadow-card);
    }

    .site-footer {
      border-top: 1px solid var(--gm-color-border);
    }

    .footer-content {
      display: flex;
      min-height: 5rem;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding-block: 1rem;
      color: var(--gm-color-muted);
      font-size: 0.85rem;
    }

    .footer-content p {
      margin: 0;
    }

    .footer-brand {
      color: var(--gm-color-text);
    }

    .footer-nav {
      display: flex;
      gap: 1rem;
    }

    .footer-nav a {
      color: inherit;
      text-decoration: none;
    }

    .footer-nav a:hover {
      color: var(--gm-color-text);
    }

    @media (max-width: 700px) {
      .header-content {
        min-height: 4.5rem;
        flex-wrap: wrap;
        gap: 0.75rem 1rem;
        padding-block: 0.65rem;
      }

      .brand img {
        width: 7.5rem;
      }

      .main-nav {
        order: 1;
        width: 100%;
        justify-content: space-between;
        gap: 0.75rem;
      }

      .main-nav a {
        font-size: 0.82rem;
      }

      .settings-panel {
        right: var(--gm-page-gutter);
      }

      .footer-content {
        flex-wrap: wrap;
      }

      .footer-content p {
        order: 1;
        width: 100%;
      }
    }
  `,
})
export class App {
  protected readonly theme = inject(ThemeService);
  protected readonly settingsOpen = signal(false);
  protected readonly currentYear = new Date().getFullYear();

  protected closeSettings(): void {
    this.settingsOpen.set(false);
  }
}
