import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ThemePicker } from './core/theme-picker';
import { ThemeService } from './core/theme.service';

@Component({
  selector: 'gm-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ThemePicker],
  host: { '(document:keydown.escape)': 'open.set(false)' },
  template: `
    <header>
      <div class="wrap bar">
        <a routerLink="/" class="logo"><img src="logo.png" alt="ASGamma home" width="150"></a>
        <nav aria-label="Main">
          @for (l of links; track l) {
            <a [routerLink]="'/' + l" routerLinkActive="on">{{ l }}</a>
          }
        </nav>
        <button class="btn" [attr.aria-expanded]="open()" (click)="open.set(!open())">Settings</button>
      </div>
      @if (open()) { <aside class="panel" aria-label="Display settings"><gm-theme-picker /></aside> }
    </header>
    <main><router-outlet /></main>
    <footer class="wrap">ASGamma. Engineering Digital Innovation.</footer>`,
  styles: `
    header{position:sticky;top:0;z-index:5;background:var(--gm-bg);border-bottom:1px solid var(--gm-line)}
    .bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--gm-space);padding-block:calc(var(--gm-space)*.6)}
    .logo{background:#fff;border-radius:var(--gm-radius);padding:0 .4rem;line-height:0}
    nav{display:flex;gap:var(--gm-space);text-transform:capitalize}
    nav a{text-decoration:none} nav a.on{color:var(--gm-accent)}
    .panel{position:absolute;right:1rem;top:100%;width:min(360px,100% - 2rem);padding:var(--gm-space);background:var(--gm-surface);border:1px solid var(--gm-line);border-radius:var(--gm-radius)}
    footer{padding-block:2rem;color:var(--gm-muted);border-top:1px solid var(--gm-line)}`,
})
export class App {
  private theme = inject(ThemeService); // applies saved theme at startup
  protected open = signal(false);
  protected links = ['services', 'work', 'about', 'contact'];
}
