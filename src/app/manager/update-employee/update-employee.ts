import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { EmployeeService } from '../services/employee';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-update-employee',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './update-employee.html',
  styleUrl: './update-employee.css'
})
export class UpdateEmployee implements OnInit {

  private employeeService = inject(EmployeeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  employeeId!: number;

  employee: Employee = {
    employeeCode: '',
    name: '',
    email: '',
    mobile: '',
    designation: '',
    salary: 0,
    departmentId: 1
  };

  ngOnInit(): void {

    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));

    console.log("Employee ID:", this.employeeId);

    this.employeeService.getEmployeeById(this.employeeId).subscribe({

      next: (data) => {

        console.log("Employee Data:", data);

        this.employee = data;

      },

      error: (err) => {

        console.error("GET ERROR:", err);

        alert("Failed to Load Employee");

      }

    });

  }

  updateEmployee(): void {

    this.employeeService
      .updateEmployee(this.employeeId, this.employee)
      .subscribe({

        next: () => {

          alert("Employee Updated Successfully");

          this.router.navigate(['/manager-dashboard']);

        },

        error: (err) => {

          console.error(err);

          alert("Update Failed");

        }

      });

  }

}