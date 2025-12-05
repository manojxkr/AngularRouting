import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  @ViewChild('username') username: ElementRef;
  @ViewChild('password') password: ElementRef;
  authService: AuthService = inject(AuthService);
  router: Router = inject(Router);
  activeRoute: ActivatedRoute = inject(ActivatedRoute);
  OnLoginClicked() {
    const username = this.username.nativeElement.value;
    const password = this.password.nativeElement.value;

    const user = this.authService.login(username, password);
    if (user === undefined) {
      alert('The login Credentials you have enetred is not correct');
    } else {
      alert('Welcome ' + user.name + '. You are Logged In.');
      this.router.navigate(['/Courses']);
    }
  }
  ngOnInit() {
    this.activeRoute.queryParamMap.subscribe((queires) => {
      const logout = Boolean(queires.get('logout'));
      if (logout) {
        this.authService.logout();
        alert('You are now logged Out.IsLogged = ' + this.authService.isLogged);
      }
    });
  }
}
