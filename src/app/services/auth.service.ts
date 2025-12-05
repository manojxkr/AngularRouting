import { Injectable, inject } from '@angular/core';
import { UserService } from './user.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isLogged: Boolean = false;
  userService: UserService = inject(UserService);

  login(username: string, password: string) {
    let user = this.userService.users.find(
      (u) => u.username === username && u.password === password
    );
    if (user === undefined) this.isLogged = false;
    else this.isLogged = true;
    return user;
  }

  // loginn(username: string, password: string) {
  //   let userr = this.userService.users.find((u) => {
  //     u.username === username && u.password === password;
  //   });
  //   if (userr === undefined) {
  //     this.isLogged = false;
  //   }
  //   else
  //     this.isLogged=true
  //   return userr
  // }
  logout() {
    this.isLogged = false;
  }
  // isAuth()
  // {
  //   return this.isLogged;
  // }

  IsAuthenticated() {
    return this.isLogged;
  }
}
