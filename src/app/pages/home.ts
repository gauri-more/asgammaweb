import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemePicker } from '../core/theme-picker';

@Component({
  selector: 'gm-home',
  imports: [RouterLink, ThemePicker],
  template: `
    <section class="hero">
      <svg viewBox="0 0 1200 500" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-20 480 Q 450 130 1220 40" />
      </svg>
      <div class="wrap">
        <h1>Engineering digital innovation</h1>
        <p>ASGamma designs and builds web applications and design systems that stay fast and clear as your business grows.</p>
        <a class="btn primary" routerLink="/contact">Start a project</a>
        <a class="btn" routerLink="/work">See our work</a>
      </div>
    </section>

    <section class="wrap">
      <h2>What we build</h2>
      <dl>
        @for (s of services; track s.name) {
          <div><dt>{{ s.name }}</dt><dd>{{ s.text }}</dd></div>
        }
      </dl>
    </section>

    <section class="wrap lab">
      <div>
        <h2>Try our design system</h2>
        <p>Every colour, space and control on this site comes from Gamma tokens. Change them and watch the whole page follow.</p>
        <gm-theme-picker />
      </div>
      @defer (on viewport) {
        <pre aria-label="Token example"><code>.card &#123;
  padding: var(--gm-space);
  color: var(--gm-text);
  background: var(--gm-surface);
  border-radius: var(--gm-radius);
&#125;</code></pre>
      } @placeholder { <pre></pre> }
    </section>

    <section class="wrap">
      <h2>How a project runs</h2>
      <ol>
        @for (s of steps; track s) { <li>{{ s }}</li> }
      </ol>
      <a class="btn primary" routerLink="/contact">Contact us</a>
    </section>`,
  styles: `
    section{padding-block:calc(var(--gm-space)*4)}
    .hero{position:relative;overflow:hidden;min-height:75vh;display:grid;align-items:center}
    .hero .wrap{position:relative}
    h1{font-size:clamp(2.5rem,7vw,5.5rem);max-width:12ch}
    h2{font-size:clamp(1.6rem,3vw,2.4rem)}
    p{max-width:52ch;color:var(--gm-muted)}
    .btn{margin:0 .5rem .5rem 0}
    svg{position:absolute;inset:0;width:100%;height:100%;fill:none}
    path{stroke:var(--gm-accent);stroke-width:5;stroke-dasharray:1600;animation:draw 1.8s ease-out both;opacity:.8}
    @keyframes draw{from{stroke-dashoffset:1600}to{stroke-dashoffset:0}}
    dl div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:var(--gm-space);padding-block:var(--gm-space);border-top:1px solid var(--gm-line)}
    dt{font:600 1.3rem var(--gm-display)} dd{margin:0;color:var(--gm-muted)}
    .lab{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:2rem}
    pre{margin:0;padding:calc(var(--gm-space)*2);min-height:14rem;overflow:auto;background:var(--gm-surface);border:1px solid var(--gm-line);border-radius:var(--gm-radius)}
    li{padding-block:calc(var(--gm-space)*.4)}
    @media(max-width:600px){dl div{grid-template-columns:1fr}}`,
})
export class Home {
  protected services = [
    { name: 'Web applications', text: 'Angular front ends with signals, lazy loading and a structure your team can maintain.' },
    { name: 'Design systems', text: 'Tokens, themes, density modes and accessible components shared across products.' },
    { name: 'Modernisation', text: 'Step-by-step upgrades of older applications without stopping delivery.' },
  ];
  protected steps = ['We discuss your goals and users.', 'We design screens and agree on scope.', 'We build in short cycles you can review.', 'We launch and support the product.'];
}
