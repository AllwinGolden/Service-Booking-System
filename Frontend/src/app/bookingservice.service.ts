import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookingserviceService {

  private apiUrl = 'http://localhost:8080/api/bookings'; // backend API base

  constructor(private http: HttpClient) {}

  
  
  bookService(bookingData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/book`, bookingData);
  }

  
  getUserBookings(userName: string, userContact: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/user/${userName}/${userContact}`);
  }
  
  

  
  getServicePersonsByServiceType(serviceType: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/service-persons/${serviceType}`);        
  }

  
  getBookingsForProvider(providerName: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/provider/${providerName}`);
  }

  
  updateBookingStatus(bookingId: number, status: string): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/update-status/${bookingId}`, { status });
  }


  
  cancelBooking(bookingId: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/cancel/${bookingId}`, {});
  }
}
