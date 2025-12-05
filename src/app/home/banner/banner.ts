import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-banner',
  imports: [RouterLink],
  templateUrl: './banner.html',
  styleUrl: './banner.css',
})
export class Banner {
  router: Router = inject(Router);

  OnSearchClicked(value: string) {
    console.log(value);

    this.router.navigate(['/Courses'], { queryParams: { search: value } });
  }
}
