import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-my-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './my-profile.html',
  styleUrl: './my-profile.css'
})
export class MyProfile implements OnInit {

  private employeeService = inject(EmployeeService);
  private cdr = inject(ChangeDetectorRef);

  employee: any = {};

  ngOnInit(): void {

    this.loadProfile();

  }

  loadProfile(): void {

    this.employeeService.getProfile().subscribe({

      next: (data: any) => {

        console.log("Profile Data:", data);

        this.employee = { ...data };

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.error("Profile Error:", err);

        alert("Failed to Load Profile");

      }

    });

  }

  updateProfile(): void {

    const request = {

      email: this.employee.email,

      mobile: this.employee.mobile

    };

    this.employeeService.updateProfile(request).subscribe({

      next: () => {

        alert("Profile Updated Successfully");

        this.loadProfile();

      },

      error: (err: any) => {

        console.error(err);

        alert("Update Failed");

      }

    });

  }

}