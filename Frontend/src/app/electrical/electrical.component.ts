import { Component, OnInit } from '@angular/core';
import { BookingserviceService } from '../bookingservice.service';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-electrical',
  templateUrl: './electrical.component.html',
  standalone: true,               // Add standalone true
  imports: [NgFor, NgIf, FormsModule]
})
export class ElectricalComponent implements OnInit {

  servicePersons: any[] = [];
  selectedPerson: any = null;

  userName: string = '';
  userLocation: string = '';
  userContact: string = '';
  description: string = '';

  constructor(private bookingService: BookingserviceService) {}

  ngOnInit(): void {
    this.bookingService.getServicePersonsByServiceType('Electrical Services')
      .subscribe(data => this.servicePersons = data);
  }

  selectPerson(person: any) {
    this.selectedPerson = person;
  }

  bookService() {
    if (!this.userName || !this.userLocation || !this.userContact) {
      alert('Please fill all your details before booking.');
      return;
    }

    const booking = {
      serviceType: 'Electrical Services',
      servicePersonName: this.selectedPerson.name,
      servicePersonContact: this.selectedPerson.contact,
      userName: this.userName,
      userLocation: this.userLocation,
      userContact: this.userContact,
      description: this.description,
      status: 'Pending',
      bookingDate: this.selectedPerson?.date,
      bookingTime: this.selectedPerson?.availableTime,
    };

    this.bookingService.bookService(booking).subscribe(() => {
      alert('Your service is booked successfully!');
      this.selectedPerson = null;
      this.userName = '';
      this.userLocation = '';
      this.userContact = '';
      this.description = '';   // Reset description also
    }, () => {
      alert('Booking failed. Please try again.');
    });
  }
}
