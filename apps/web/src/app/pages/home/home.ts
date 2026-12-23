import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GmButtonComponent } from '@asgamma/design-system-angular';

@Component({
  selector: 'gm-home',
  imports: [GmButtonComponent, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly services = [
    {
      number: '01',
      title: 'Web applications',
      description: 'Fast, accessible applications built around real user needs and ready to grow with your business.',
      technologies: ['Angular', 'TypeScript', 'HTML', 'SCSS'],
    },
    {
      number: '02',
      title: 'Desktop development',
      description: 'Cross-platform desktop tools that bring web development speed to the desktop experience.',
      technologies: ['Electron', 'JavaScript', 'TypeScript'],
    },
    {
      number: '03',
      title: 'Frameworks & components',
      description: 'Reusable interfaces and design systems built to work across products, teams, and platforms.',
      technologies: ['Lit', 'Web Components', 'CSS'],
    },
    {
      number: '04',
      title: 'Mobile applications',
      description: 'Practical hybrid apps that share web skills while reaching users on the devices they use.',
      technologies: ['Ionic', 'Cordova', 'HTML'],
    },
  ];

  protected readonly technologyGroups = [
    { name: 'Web foundations', technologies: ['HTML', 'CSS', 'SCSS', 'JavaScript', 'TypeScript'] },
    { name: 'Application frameworks', technologies: ['Angular', 'Lit', 'Web Components'] },
    { name: 'Beyond the browser', technologies: ['Electron', 'Ionic', 'Cordova'] },
  ];

  protected readonly steps = [
    {
      number: '01 / DISCOVER',
      title: 'Understand the goal',
      description: 'Align on your users, constraints, and what a successful outcome looks like.',
    },
    {
      number: '02 / DESIGN',
      title: 'Shape the solution',
      description: 'Plan the experience and architecture before committing to the build.',
    },
    {
      number: '03 / BUILD',
      title: 'Deliver in the open',
      description: 'Build in focused increments, sharing progress and incorporating feedback.',
    },
    {
      number: '04 / IMPROVE',
      title: 'Launch and evolve',
      description: 'Ship with confidence and keep the product maintainable as it grows.',
    },
  ];
}
