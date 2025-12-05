import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  firstName: string = '';
  lastName: string = '';
  country: string = 'ind';
  message: string = '';

  isSubmitted: boolean = false;

  OnSubmit() {
    this.isSubmitted = true;
  }

  canExit() {
    console.log('canExit called!');
    if ((this.firstName || this.lastName || this.message) && !this.isSubmitted) {
      return confirm('You have unsaved changes. Do you want to navigate away?');
    } else {
      return true;
    }
  }
}
