
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EmployeeModel } from '../models/Employee.model';
import { baseUrl } from '../constants/constant';

@Injectable({ providedIn: 'root' })
export class EmployeeService {

  constructor(private http: HttpClient) {}

  getEmployees(): Observable<EmployeeModel[]> {
    return this.http.get<EmployeeModel[]>(baseUrl+'/getAllEmployee');
  }

  createEmployee(body:any): Observable<EmployeeModel>{
    return this.http.post<EmployeeModel>(baseUrl+'/CreateNewEmployee',body)
  }
  deleteEmployee(id:number):Observable<any>{
    return this.http.delete(baseUrl+'/DeleteEmployee', {
       params: { id }
     });

  }
  updateEmployee(id:number,body:EmployeeModel):Observable<any>{
    return this.http.put(baseUrl+`/updateEmployee?id=${id}`,body);
  }
}

