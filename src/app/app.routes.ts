import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Courses } from './courses/courses';
import { NotFound } from './not-found/not-found';
import { CoursesDetails } from './courses/courses-details/courses-details';
import { Popular } from './home/popular/popular';
import { Login } from './login/login';
import { CheckOut } from './check-out/check-out';
//import { AuthGuardService } from './services/authguard.service';
import { canActivate } from './auth.guard';
import { CanActivateChild, resolve } from './auth.guard';
import { NgModule } from '@angular/core';
//import { AuthGuardService } from './services/authguard.service';

export const routes: Routes = [
  //{ path: '', redirectTo: 'Home', pathMatch: 'full' },
  { path: '', component: Home },
  { path: 'Home', component: Home },
  { path: 'About', component: About },
  {
    path: 'Contact',
    component: Contact,
    canDeactivate: [
      (comp) => {
        return comp.canExit();
      },
    ],
  },
  { path: 'Courses', component: Courses, resolve: { courses: resolve } },
  //{ path: 'Courses/Course/:id', component: CoursesDetails },
  {
    path: 'Courses',
    canActivateChild: [CanActivateChild],
    children: [
      { path: 'Course/:id', component: CoursesDetails },
      { path: 'Popular', component: Popular },
      { path: 'Checkout', component: CheckOut },
    ],
  },
  { path: 'Login', component: Login },
  { path: '**', component: NotFound },
];
@NgModule({
  imports: [RouterModule.forRoot(routes, { enableTracing: true })],
  exports: [RouterModule],
})
export class RoutingModule {}
