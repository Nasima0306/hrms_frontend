import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Employee } from '../../models/employee';
import { EmployeeService } from '../services/employee';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css'
})
export class AddEmployee {

  private employeeService = inject(EmployeeService);
  private router = inject(Router);

  employee: Employee = {
    username: '',
    password: '',
    employeeCode: '',
    name: '',
    email: '',
    mobile: '',
    designation: '',
    salary: 0,
    departmentId: 0,
    managerId: 0
  };

  saveEmployee() {

    this.employeeService.createEmployee(this.employee).subscribe({

      next: () => {

        alert('Employee Added Successfully');

        this.router.navigate(['/manager-dashboard']);

      },

      error: (err) => {

        console.error(err);

        alert('Failed to Add Employee');

      }

    });

  }

}