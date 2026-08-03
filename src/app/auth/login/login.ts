import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Auth, LoginRequest } from '../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private authService = inject(Auth);
  private router = inject(Router);

  // Dropdown selected role
  selectedRole: string = 'MANAGER';

  loginRequest: LoginRequest = {
    username: '',
    password: ''
  };

  login() {

    this.authService.login(this.loginRequest).subscribe({

      next: (response) => {

        // Check whether selected role matches backend role
        if (this.selectedRole !== response.role) {
          alert('Please select the correct role.');
          return;
        }

        this.authService.saveUser(response);

        if (response.role === 'MANAGER') {
          this.router.navigate(['/manager-dashboard']);
        } else {
          this.router.navigate(['/employee-dashboard']);
        }

      },

      error: () => {
        alert('Invalid Username or Password');
      }

    });

  }

}