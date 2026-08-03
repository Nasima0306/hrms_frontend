import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ManagerLeave } from '../../models/manager-leave';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8080/api/manager';

  getAllLeaves(): Observable<ManagerLeave[]> {
    return this.http.get<ManagerLeave[]>(`${this.apiUrl}/leaves`);
  }

  approveLeave(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/leaves/${id}/approve`, {});
  }

  rejectLeave(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/leaves/${id}/reject`, {});
  }

}