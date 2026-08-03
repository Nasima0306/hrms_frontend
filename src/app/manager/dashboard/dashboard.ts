import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../core/services/auth';

import { EmployeeService } from '../services/employee';

@Component({
  selector: 'app-manager-dashboard',
  standalone: true,
   imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  private employeeService = inject(EmployeeService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private auth = inject(Auth);

  employees: any[] = [];

  ngOnInit(): void {

    console.log("Dashboard Loaded");

    this.loadEmployees();

  }

  loadEmployees(): void {

    console.log("Loading employees...");

    this.employeeService.getAllEmployees().subscribe({

      next: (data) => {

        console.log("Employees received:", data);

        this.employees = [...data];

        console.log("Employees assigned:", this.employees);

        // Force Angular to refresh the UI
        this.cdr.detectChanges();

      },

      error: (err) => {

        console.log("STATUS =", err.status);
        console.log("BODY =", err.error);
        console.error(err);

      }

    });

  }

  goToAddEmployee(): void {

    this.router.navigate(['/add-employee']);

  }
  goToManageLeaves(): void {

  this.router.navigate(['/manage-leaves']);

}
  editEmployee(id: number): void {
  this.router.navigate(['/update-employee', id]);
}

deleteEmployee(id: number): void {

  if (!confirm('Delete this employee?')) {
    return;
  }

  this.employeeService.deleteEmployee(id).subscribe({

    next: () => {

      alert('Employee Deleted Successfully');

      this.loadEmployees();

    },

    error: (err) => {

      console.error(err);

      alert('Delete Failed');

    }

  });

}
logout(): void {

  this.auth.logout();

  this.router.navigate(['/']);

}

}