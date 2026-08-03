import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Employee } from '../../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8080/api/manager';

  // Get all employees
  getAllEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.apiUrl}/employees`);
  }

  // Get employee by id
  getEmployeeById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/employees/${id}`);
  }

  // Add employee
  createEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(
      `${this.apiUrl}/employees`,
      employee
    );
  }

  // Update employee
  updateEmployee(id: number, employee: Employee): Observable<Employee> {
    return this.http.put<Employee>(
      `${this.apiUrl}/employees/${id}`,
      employee
    );
  }

  // Delete employee
  deleteEmployee(id: number): Observable<string> {
  return this.http.delete(
    `${this.apiUrl}/employees/${id}`,
    {
      responseType: 'text'
    }
  );
}

applyLeave(request: any): Observable<any> {

  return this.http.post(
    `${this.apiUrl}/leave`,
    request
  );

}

}