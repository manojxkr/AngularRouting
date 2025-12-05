import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Banner } from './banner/banner';
import { Popular } from './popular/popular';
import { Services } from './services/services';
import { ContactUs } from './contact-us/contact-us';
import { Testimony } from './testimony/testimony';

@Component({
  selector: 'app-home',
  imports: [Banner, Popular, Services, ContactUs, Testimony, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  activeRoute: ActivatedRoute = inject(ActivatedRoute);

  ngOnInit() {
    this.activeRoute.fragment.subscribe((fragment) => {
      this.JumpToSection(fragment);
      //console.log(fragment);
    });
  }

  JumpToSection(section: string) {
    if (!section) return;
    document.getElementById(section).scrollIntoView({ behavior: 'smooth' });
  }
}
