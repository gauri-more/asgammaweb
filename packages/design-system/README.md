# ASGamma Design System

The design system is split by responsibility so the Lit web component is the
shared implementation and Angular and React provide framework-native APIs.

## Packages

- `@asgamma/design-tokens` owns the theme and density Sass tokens.
- `@asgamma/design-system-lit` owns the framework-independent `<as-button>`
  custom element.
- `@asgamma/design-system-angular` exports the standalone `GmButtonComponent`
  Angular adapter.
- `@asgamma/design-system-react` exports the `GmButton` React adapter.

## Button examples

Lit or plain HTML:

```html
<as-button variant="primary" href="/contact">Contact us</as-button>
```

Angular:

```ts
import { Component } from '@angular/core';
import { GmButtonComponent } from '@asgamma/design-system-angular';

@Component({
  imports: [GmButtonComponent],
  template: '<gm-button variant="primary" href="/contact">Contact us</gm-button>',
})
export class Example {}
```

For direct custom-element usage, import `GmButtonDirective`, add
`CUSTOM_ELEMENTS_SCHEMA` to the consuming component, and use its attribute
selector:

```html
<as-button gmButton variant="secondary" size="small">Learn more</as-button>
```

```ts
import { CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import { GmButtonDirective } from '@asgamma/design-system-angular';

@Component({
  imports: [GmButtonDirective],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: '<as-button gmButton variant="secondary">Learn more</as-button>',
})
export class Example {}
```

React:

```tsx
import { GmButton } from '@asgamma/design-system-react';

export function Example() {
  return <GmButton variant="primary" href="/contact">Contact us</GmButton>;
}
```

The web app loads design tokens globally. Other Sass consumers can import the
token package entry point using Sass's Node package importer:

```scss
@use 'pkg:@asgamma/design-tokens/styles.scss';
```

## Workspace commands

- `pnpm install` installs workspace packages and creates `pnpm-lock.yaml`.
- `pnpm dev` starts the Angular web app after building its design-system dependencies.
- `pnpm build` builds workspace packages and the web app in dependency order.
- `pnpm build:design-system` builds the framework libraries.

Dependency versions are centralized in the pnpm workspace catalog.
