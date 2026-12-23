import { createComponent } from '@lit/react';
import React from 'react';
import { AsButton } from '@asgamma/design-system-lit';

export const GmButton = createComponent({
  tagName: 'as-button',
  elementClass: AsButton,
  react: React,
});
