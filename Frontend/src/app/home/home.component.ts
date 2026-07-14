import { NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [NgIf,FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  showLoginOptions = false;
  showUserLoginForm = false;
  showProviderLoginForm = false;

  userName: string = '';
  userContact: string = '';
  providerName: string = '';

  constructor(private router: Router, private http: HttpClient) {}

  toggleLoginOptions() {
    this.showLoginOptions = !this.showLoginOptions;
  }

  loginAsUser() {
    if (this.userName.trim() && this.userContact.trim()) {
      this.http.get<{ name: string, contact: string }[]>('http://localhost:8080/api/user/all')
        .subscribe((userList) => {
          const found = userList.find(user =>
            user.name === this.userName.trim() && user.contact === this.userContact.trim()
          );
          if (found) {
            sessionStorage.setItem('userName', found.name);
            sessionStorage.setItem('userContact', found.contact);
            this.router.navigate(['/service-list']);
          } else {
            alert('Invalid User Credentials');
          }
        });
    } else {
      alert('Please enter both name and contact');
    }
  }

  loginAsProvider() {
    if (this.providerName.trim()) {
      this.http.get<{ name: string }[]>('http://localhost:8080/api/service-persons')
        .subscribe((providerList) => {
          const found = providerList.find(provider =>
            provider.name === this.providerName.trim()
          );
          if (found) {
            sessionStorage.setItem('providerName', found.name);
            this.router.navigate(['/provider-dashboard']);
          } else {
            alert('Invalid Provider Name');
          }
        });
    } else {
      alert('Please enter provider name');
    }
  }
}