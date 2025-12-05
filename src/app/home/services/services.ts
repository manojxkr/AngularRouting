import { CommonModule } from '@angular/common';
import { Component ,inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServicesService } from '../../services/service.service';

@Component({
  selector: 'app-services',
  imports: [FormsModule, CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
  
  
})
export class Services {
  
   servicesService = inject(ServicesService);
   services: { title: string;  description: string }[] = [];

   ngOnInit() {
     this.services = this.servicesService.services;
   }
}
