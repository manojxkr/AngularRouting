import { Component, inject } from '@angular/core';
import { CourseService } from '../services/courses.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Course } from '../Models/courses';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CheckOut } from '../check-out/check-out';

@Component({
  selector: 'app-courses',
  imports: [FormsModule, CommonModule, RouterModule, RouterLink, CheckOut],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
  coursesService = inject(CourseService);
  AllCourses: Course[] = this.coursesService.courses;
  searchString: string;

  activeRoute: ActivatedRoute = inject(ActivatedRoute);

  ngOnInit() {
    //this.searchString = this.activeRoute.snapshot.queryParams['search'];
    //this.searchString = this.activeRoute.snapshot.queryParamMap.get('search');
    //console.log(this.searchString);
    // console.log(this.AllCourses);

    this.activeRoute.queryParamMap.subscribe((data) => {
      this.searchString = data.get('search');

      if (
        this.searchString === undefined ||
        this.searchString === '' ||
        this.searchString === null
      ) {
        // this.coursesService.getAllcourses().subscribe((data: Course[]) => {
        //   this.AllCourses = data;
        // });

        this.AllCourses = this.activeRoute.snapshot.data['courses'];
      } else {
        this.AllCourses = this.coursesService.courses.filter((x) =>
          x.title.toLowerCase().includes(this.searchString.toLowerCase())
        );
      }
    });
  }
}
