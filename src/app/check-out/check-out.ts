import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-check-out',
  imports: [],
  templateUrl: './check-out.html',
  styleUrl: './check-out.css',
})
export class CheckOut {
  activeRoute: ActivatedRoute = inject(ActivatedRoute);
  router: Router = inject(Router);
  course;

  ngOnInit() {
    // this.activeRoute.data.subscribe((data) => {
    //   this.course = data;
    // })

    // this.course = this.router.getCurrentNavigation().extras.state;
    this.course = history.state;
  }
}
