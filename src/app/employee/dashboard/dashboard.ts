import {
  Component,
  OnInit,
  ChangeDetectorRef,
  inject
} from '@angular/core';

import { Auth } from '../../core/services/auth';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  private auth = inject(Auth);
private router = inject(Router);

  employeeName: string = '';

  ngOnInit(): void {

    this.employeeName = localStorage.getItem('name') || 'Employee';

  }
  logout(): void {

  this.auth.logout();

  this.router.navigate(['/']);

}

}