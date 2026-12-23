import { CUSTOM_ELEMENTS_SCHEMA, Component, Input } from '@angular/core';
import type { ButtonSize, ButtonType, ButtonVariant } from '@asgamma/design-system-lit';
import '@asgamma/design-system-lit/register';

@Component({
  selector: 'gm-button',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class GmButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'medium';
  @Input() type: ButtonType = 'button';
  @Input() disabled = false;
  @Input() href?: string;
}
