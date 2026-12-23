import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'gm-soon',
  imports: [RouterLink],
  template: `<section class="wrap"><h1>This page is being built</h1><a class="btn" routerLink="/">Back to home</a></section>`,
  styles: `section{min-height:60vh;padding-top:4rem}`,
})
export class Soon {}
