import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { first } from 'rxjs';

@Component({
  selector: 'app-user-register',
  imports: [FormsModule],
  standalone:true,
  templateUrl: './user-register.component.html',
  styleUrl: './user-register.component.css'
})
export class UserRegisterComponent {

   name = '';
  contact = '';

  constructor(private http: HttpClient, private router: Router) {}

  register() {
    const user = { name: this.name, contact: this.contact };

    this.http.post('http://localhost:8080/api/user/register', user, { responseType: 'text' })
      .pipe(first()) // ensures observable completes after first value
      .subscribe({
        next: (res) => {
          alert(res);
          this.router.navigate(['/home']); // Redirect to login after success
        },
        error: (err) => {
          alert('Something went wrong!');
          console.error(err);
        }
      });
  }

}
