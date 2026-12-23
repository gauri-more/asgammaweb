import { Directive, Input } from '@angular/core';
import type { ButtonSize, ButtonType, ButtonVariant } from '@asgamma/design-system-lit';
import '@asgamma/design-system-lit/register';

@Directive({
  selector: 'as-button[gmButton]',
  standalone: true,
  host: {
    '[attr.variant]': 'variant',
    '[attr.size]': 'size',
    '[attr.type]': 'type',
    '[attr.disabled]': 'disabled ? "" : null',
    '[attr.href]': 'href',
  },
})
export class GmButtonDirective {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'medium';
  @Input() type: ButtonType = 'button';
  @Input() disabled = false;
  @Input() href?: string;
}
