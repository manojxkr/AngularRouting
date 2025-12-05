import { Injectable } from '@angular/core';
import { User } from '../Models/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  users: User[] = [
    new User(1, 'John Smith', 'js', '12345'),
    new User(2, 'Merry Jane', 'mj', '12345'),
    new User(3, 'Mark Vought', 'mv', '12345'),
    new User(4, 'Sarah King', 'sk', '12345'),
    new User(5, 'Manoj Kumar', 'mk', '12345'),
    new User(6, 'Abhimanyu Kumar Singh', 'aks', '12345'),
  ];
}
