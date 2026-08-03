import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-apply-leave',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './apply-leave.html',
  styleUrl: './apply-leave.css'
})
export class ApplyLeave {

  private employeeService = inject(EmployeeService);
  private router = inject(Router);

  leave = {

    leaveType: 'PAID',

    fromDate: '',

    toDate: '',

    reason: ''

  };

  applyLeave() {

    this.employeeService.applyLeave(this.leave).subscribe({

      next: () => {

        alert("Leave Applied Successfully");

        this.router.navigate(['/employee-dashboard']);

      },

      error: (err: any) => {

        console.error(err);

        alert("Failed to Apply Leave");

      }

    });

  }

}