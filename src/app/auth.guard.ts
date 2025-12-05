import { inject } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';
import { CourseService } from './services/courses.service';

export const canActivate = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.IsAuthenticated()) {
    return true;
  } else {
    router.navigate(['/Login']);
    return false;
  }

};

export const CanActivateChild=()=>{
   return  canActivate()
}
export const resolve=()=>
{
  const courseService =inject(CourseService)
  return  courseService.getAllcourses()

}
