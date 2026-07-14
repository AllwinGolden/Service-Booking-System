import { Component, OnInit } from '@angular/core';
import { BookingserviceService } from '../bookingservice.service';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-provider-dashboard',
  templateUrl: './provider-dashboard.component.html',
  standalone: true,
  imports: [NgFor, NgIf]
})
export class ProviderDashboardComponent implements OnInit {

  providerName: string = '';
  bookings: any[] = [];
  loading: boolean = true;

  constructor(private bookingService: BookingserviceService) {}

  ngOnInit(): void {
    const storedProviderName = sessionStorage.getItem('providerName'); // ✅ fixed
    if (storedProviderName) {
      this.providerName = storedProviderName;
      this.fetchBookings();
    }
  }

  fetchBookings(): void {
    this.bookingService.getBookingsForProvider(this.providerName).subscribe({
      next: (data) => {
        this.bookings = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching bookings:', err);
        this.loading = false;
      }
    });
  }

  acceptBooking(bookingId: number): void {
    this.bookingService.updateBookingStatus(bookingId, 'Confirmed').subscribe({
      next: () => this.fetchBookings(),
      error: (err) => console.error('Error accepting booking:', err)
    });
  }

  rejectBooking(bookingId: number): void {
    this.bookingService.updateBookingStatus(bookingId, 'Cancelled').subscribe({
      next: () => this.fetchBookings(),
      error: (err) => console.error('Error rejecting booking:', err)
    });
  }
}
