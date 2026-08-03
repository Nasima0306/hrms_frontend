import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EmployeeLeave } from '../../models/employee-leave';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8080/api/employee';

  getProfile(): Observable<any> {
    return this.http.get(`${this.apiUrl}/profile`);
  }

  updateProfile(employee: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/profile`, employee);
  }

  applyLeave(request: any): Observable<any> {

  return this.http.post(
    `${this.apiUrl}/leave`,
    request
  );

}
getMyLeaves() {

  return this.http.get<EmployeeLeave[]>(
    `${this.apiUrl}/leaves`
  );

}

}