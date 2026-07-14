import { Component, OnInit } from '@angular/core';
import { BookingserviceService } from '../bookingservice.service';
import { Router } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-my-bookings',
  imports: [NgFor,NgIf],
  templateUrl: './my-bookings.component.html',
  styleUrls: ['./my-bookings.component.css'],
})
export class MyBookingsComponent implements OnInit {
  bookings: any[] = [];

  constructor(
    private bookingService: BookingserviceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const userName = sessionStorage.getItem('userName');
    const userContact = sessionStorage.getItem('userContact');

    console.log('User:', userName, 'Contact:', userContact);

    if (userName && userContact) {
      this.bookingService.getUserBookings(userName, userContact).subscribe({
        next: (data: any[]) => {
          console.log('Received bookings:', data);
          this.bookings = data;
        },
        error: (err) => {
          console.error('Failed to load bookings', err);
        }
      });
    }
  }
}
