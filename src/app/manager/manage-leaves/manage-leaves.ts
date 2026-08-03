
import { CommonModule } from '@angular/common';
import { LeaveService } from '../services/leave';
import { ManagerLeave } from '../../models/manager-leave';
import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

@Component({
  selector: 'app-manage-leaves',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-leaves.html',
  styleUrl: './manage-leaves.css'
})
export class ManageLeaves implements OnInit {

  private leaveService = inject(LeaveService);
  private cdr = inject(ChangeDetectorRef);

  leaves: ManagerLeave[] = [];

  ngOnInit(): void {

    this.loadLeaves();

  }

 loadLeaves(): void {

  console.log("Loading leave requests...");

  this.leaveService.getAllLeaves().subscribe({

 next: (data) => {

  console.log("Received:", data);

  this.leaves = [...data];

  this.cdr.detectChanges();

},

    error: (err) => {

      console.error("API ERROR:", err);

    }

  });

}

  approveLeave(id: number): void {

    this.leaveService.approveLeave(id).subscribe({

      next: () => {

        alert("Leave Approved");

        this.loadLeaves();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  rejectLeave(id: number): void {

    this.leaveService.rejectLeave(id).subscribe({

      next: () => {

        alert("Leave Rejected");

        this.loadLeaves();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

}