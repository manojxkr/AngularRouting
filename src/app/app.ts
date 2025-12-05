import { Component, inject, signal } from '@angular/core';
import { NavigationCancel, NavigationError, RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { Router, NavigationStart, NavigationEnd, Event } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('AnularRouting');
  // constructor(private router: Router) {
  //   this.router.events.subscribe((event: Event) => {
  //    // console.log('Router Event:', event);
  //   });
  // }
  router: Router = inject(Router);

  showLoader: boolean = false;
  ngOnInit() {
    this.router.events.subscribe((routerEvent: Event) => {
      if (routerEvent instanceof NavigationStart) {
        this.showLoader = true;
      }
      if (
        routerEvent instanceof NavigationEnd ||
        routerEvent instanceof NavigationCancel ||
        routerEvent instanceof NavigationError
      ) {
        this.showLoader = false;
      }
    });
  }
}
