import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

export type ButtonVariant = 'primary' | 'secondary' | 'quiet';
export type ButtonSize = 'small' | 'medium' | 'large';
export type ButtonType = 'button' | 'submit' | 'reset';

@customElement('as-button')
export class AsButton extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      vertical-align: middle;
    }

    :host([hidden]) {
      display: none;
    }

    button,
    a {
      display: inline-flex;
      min-height: var(--gm-button-height, 2.75rem);
      align-items: center;
      justify-content: center;
      gap: 0.55rem;
      padding: 0.65rem 1.15rem;
      border: 1px solid var(--gm-button-border, var(--gm-color-border, #d5def0));
      border-radius: var(--gm-button-radius, var(--gm-radius-sm, 0.65rem));
      background: var(--gm-button-background, var(--gm-color-surface, #fff));
      color: var(--gm-button-color, var(--gm-color-text, #172033));
      font: 700 1rem/1.2 var(--gm-font-body, system-ui, sans-serif);
      text-decoration: none;
      cursor: pointer;
      transition:
        background-color 160ms ease,
        border-color 160ms ease,
        transform 160ms ease;
    }

    button:hover:not(:disabled),
    a:hover:not([aria-disabled='true']) {
      transform: translateY(-2px);
    }

    button:focus-visible,
    a:focus-visible {
      outline: 3px solid var(--gm-color-accent, #ff7a00);
      outline-offset: 3px;
    }

    button:disabled,
    a[aria-disabled='true'] {
      cursor: not-allowed;
      opacity: 0.6;
      transform: none;
    }

    .primary {
      --gm-button-background: var(--gm-color-accent, #5a55df);
      --gm-button-border: var(--gm-color-accent, #5a55df);
      --gm-button-color: var(--gm-color-on-accent, #fff);
    }

    .secondary {
      --gm-button-background: var(--gm-color-surface-raised, #eef1f8);
      --gm-button-border: var(--gm-color-border, #d5def0);
    }

    .quiet {
      --gm-button-background: transparent;
      --gm-button-border: transparent;
    }

    .small {
      --gm-button-height: 2.25rem;
      padding-inline: 0.85rem;
      font-size: 0.875rem;
    }

    .large {
      --gm-button-height: 3.25rem;
      padding-inline: 1.4rem;
    }

    @media (prefers-reduced-motion: reduce) {
      button,
      a {
        transition: none;
      }
    }
  `;

  constructor() {
    super();
    this.variant = 'primary';
    this.size = 'medium';
    this.disabled = false;
    this.type = 'button';
  }

  @property({ reflect: true })
  declare variant: ButtonVariant;

  @property({ reflect: true })
  declare size: ButtonSize;

  @property({ type: Boolean, reflect: true })
  declare disabled: boolean;

  @property({ reflect: true })
  declare href?: string;

  @property({ reflect: true })
  declare type: ButtonType;

  render() {
    const classes = `${this.variant} ${this.size}`;

    if (this.href) {
      return html`
        <a
          part="button"
          class=${classes}
          href=${this.disabled ? nothing : this.href}
          aria-disabled=${this.disabled ? 'true' : nothing}
          tabindex=${this.disabled ? -1 : nothing}
          @click=${this.preventDisabledNavigation}
        >
          <slot></slot>
        </a>
      `;
    }

    return html`
      <button
        part="button"
        class=${classes}
        type=${this.type}
        ?disabled=${this.disabled}
      >
        <slot></slot>
      </button>
    `;
  }

  private preventDisabledNavigation(event: Event): void {
    if (this.disabled) {
      event.preventDefault();
    }
  }
}
