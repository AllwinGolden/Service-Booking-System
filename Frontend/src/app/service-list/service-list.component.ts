import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MyBookingsComponent } from '../my-bookings/my-bookings.component';
import { BookingserviceService } from '../bookingservice.service';

@Component({
  selector: 'app-service-list',
  imports: [NgFor,RouterLink],
  standalone:true,
  templateUrl: './service-list.component.html',
  styleUrl: './service-list.component.css',
})
export class ServiceListComponent {

  hover = false;

  services = [
    { id: 1, name: 'AC Repair & Maintenance', route: '/ac-repair',image: 'assets/image/ac.jpg' },
    { id: 2, name: 'Plumbing Services', route: '/plumbing',image: 'assets/image/plumbing.jpg' },
    { id: 3, name: 'Electrical Services', route: '/electrical',image: 'assets/image/electrical.jpg' },
    { id: 4, name: 'Home Cleaning Services', route: '/home-cleaning',image: 'assets/image/homecleaning.png' },
    { id: 5, name: 'Pest Control', route: '/pest-control',image: 'assets/image/PestControl.jpg' }
  ];

  constructor(private router: Router) {}

//  goToMyBookings() {
  //  this.router.navigate(['/my-bookings']); // Navigate to My Bookings page
 // }
}
