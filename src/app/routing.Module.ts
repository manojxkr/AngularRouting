// import { NgModule } from '@angular/core';

// import { Home } from './home/home';
// import { About } from './about/about';
// import { Contact } from './contact/contact';
// import { Courses } from './courses/courses';
// import { NotFound } from './not-found/not-found';
// import { CoursesDetails } from './courses/courses-details/courses-details';
// import { Popular } from './home/popular/popular';
// import { RouterModule, Routes } from '@angular/router';

// export const routes: Routes = [
//   //{ path: '', redirectTo: 'Home', pathMatch: 'full' },
//   { path: '', component: Home },
//   { path: 'Home', component: Home },
//   { path: 'About', component: About },
//   { path: 'Contact', component: Contact },
//   { path: 'Courses', component: Courses },
//   //{ path: 'Courses/Course/:id', component: CoursesDetails },
//   {
//     path: 'Courses',
//     children: [
//       { path: 'Course/:id', component: CoursesDetails },
//       { path: 'Popular', component: Popular },
//     ],
//   },
//   { path: '**', component: NotFound },
// ];

// @NgModule({
//   imports: [RouterModule.forRoot(routes)],
//   exports: [RouterModule],
// })
// export class RoutingModule {}
