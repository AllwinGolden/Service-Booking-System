import { NgStyle } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { first } from 'rxjs';

@Component({
  selector: 'app-serviceperson-register',
  imports: [FormsModule],
  standalone:true,
  templateUrl: './serviceperson-register.component.html',
  styleUrl: './serviceperson-register.component.css'
})
export class ServicepersonRegisterComponent {

   name = '';
  contact = '';
  serviceType = '';
  location = '';
  experience = '';

  constructor(private http: HttpClient, private router: Router) {}

  register() {
    const servicePerson = {
      name: this.name,
      contact: this.contact,
      serviceType: this.serviceType,
      location: this.location,
      experience: this.experience
    };

    this.http.post('http://localhost:8080/api/serviceperson/register', servicePerson, { responseType: 'text' })
      .pipe(first()) // Ensures auto unsubscribe
      .subscribe({
        next: (res) => {
          alert(res);
          this.router.navigate(['/main']);
          // You can redirect here if needed (e.g., to login or dashboard)
          // this.router.navigate(['/provider-login']);
        },
        error: (err) => {
          alert('Error during registration');
          console.error(err);
        }
      });
  }

}
