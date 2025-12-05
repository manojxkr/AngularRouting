import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CourseService } from '../../services/courses.service';
import { Course } from '../../Models/courses';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-popular',
  imports: [RouterLink,CommonModule],
  templateUrl: './popular.html',
  styleUrl: './popular.css',
})
export class Popular {
   courseService = inject(CourseService);
   popularCourses: Course[] = [];
   ngOnInit() {
   this.popularCourses = this.courseService.courses.filter((c) => {
      return c.rating >=1;
    });
   }
  activeRoute :ActivatedRoute=inject(ActivatedRoute)
  router: Router = inject(Router);
  navigateToCouses() {
    //this.router.navigate(['Courses'],{relativeTo:this.activeRoute});
    this.router.navigateByUrl('Courses')
  }
}
