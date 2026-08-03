import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { EmployeeService } from '../services/employee.service';
import { EmployeeLeave } from '../../models/employee-leave';

@Component({
  selector: 'app-my-leave-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-leave-history.html',
  styleUrl: './my-leave-history.css'
})
export class MyLeaveHistory implements OnInit {

  private employeeService = inject(EmployeeService);
  private cdr = inject(ChangeDetectorRef);

  leaves: EmployeeLeave[] = [];

  ngOnInit(): void {

    this.loadLeaves();

  }

  loadLeaves(): void {

    console.log("Loading Leave History...");

    this.employeeService.getMyLeaves().subscribe({

      next: (data: EmployeeLeave[]) => {

        console.log("Received:", data);

        this.leaves = [...data];

        console.log("Leaves:", this.leaves);

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.error(err);

      }

    });

  }

}