import { ChangeDetectorRef, Component, signal,effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { EmployeeModel } from '../../models/Employee.model';
import { EmployeeService } from '../../services/employees';
import { EmployeeDetailRow } from '../../components/employee-detail-row/employee-detail-row';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule, FormsModule,EmployeeDetailRow],
  templateUrl: './employee.html',
  styleUrls: ['./employee.css']
})
export class Employee {
  employees: EmployeeModel[] = [];
  employee: EmployeeModel = new EmployeeModel();
  private nameVariable = signal(""); 
  updateVariable(val:any){
    this.nameVariable.set(val);
  }
  getVariable(){
    return this.nameVariable();
  }
  isLoading = false;
  errorMessage = '';

  constructor(private employeeService: EmployeeService, private cdr: ChangeDetectorRef) {}

  isEditMode = false;

  searchTerm = '';

  successMessage = '';
  
  ngOnInit(){
   this.loadEmployees();
  }
  loadEmployees(): void {
    
    this.isLoading = true;
    this.errorMessage = '';

    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data ?? [];
        this.cdr.markForCheck();
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load employees';
        this.isLoading = false;
      }
    });

  }

  refreshEmployees(): void {
    this.loadEmployees();
    this.successMessage = 'Employee list refreshed ✅';
    setTimeout(() => (this.successMessage = ''), 1500);
  }

  get filteredEmployees(): EmployeeModel[] {
    const q = this.searchTerm.trim().toLowerCase();
    if (!q) return this.employees;

    return this.employees.filter(e =>
      (e.empName || '').toLowerCase().includes(q) ||
      (e.email || '').toLowerCase().includes(q) ||
      (e.deptName || '').toLowerCase().includes(q) ||
      (e.designation || '').toLowerCase().includes(q) ||
      (e.role || '').toLowerCase().includes(q) ||
      String(e.empId).includes(q)
    );
  }

  onSubmit(form: NgForm): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (form.invalid) {
      Object.values(form.controls).forEach(c => c.markAsTouched());
      this.errorMessage = 'Please correct the highlighted errors.';
      console.log("issue in form ")
      return;
    }

    if (this.isEditMode) {
      const idx = this.employees.findIndex(e => e.empId === this.employee.empId);
      if (idx > -1) {
        this.employees[idx] = { ...this.employee };
        this.employeeService.updateEmployee(this.employee.empId || 0 ,this.employee).subscribe({
          next:(data)=>{
            console.log("updating the employee",data)
          },
          error:(err)=>{
            console.log("error in updating",err)
          }
        })
        this.successMessage = 'Employee updated successfully ✅';
      } else {
        this.errorMessage = 'Employee not found to update.';
      }
    } else {
      // const exists = this.employees.some(e => e.empId === this.employee.empId);
      // if (exists) {
      //   this.errorMessage = 'Employee ID already exists. Please use a unique ID.';
      //   return;
      // }
      this.employeeService.createEmployee(this.employee).subscribe({
  next: (created) => {
    this.successMessage = 'Employee created successfully ✅';
    this.resetEmployee(form); 
  },
  error: (err) => {
    console.error('Create employee failed:', err);
    this.errorMessage = 'Employee creation failed ❌';
  }
});

      this.employees = [{ ...this.employee }, ...this.employees];
      this.successMessage = 'Employee created successfully ✅';
    }

    setTimeout(() => {
      this.successMessage = '';
      this.errorMessage = '';
    }, 2000);
  }

  editEmployee(emp: any): void {
    this.isEditMode = true;
    this.employee = { ...emp }; 
    this.successMessage = '';
    this.errorMessage = '';
  }

  cancelEdit(form: NgForm): void {
    this.isEditMode = false;
    this.resetEmployee(form);
  }

  deleteEmployee(empId: any): void {
    let employee = this.employees.find((emp)=>emp.empId == empId)

    if(employee){
      this.employees = this.employees.filter(e => e.empId !== empId);
      this.employeeService.deleteEmployee(empId).subscribe({
        next:(data)=>{
            console.log("data for deletion",data)
        },

        error:(err)=>{
          console.log("check the error", err)
        }
      })
    }
    if (this.isEditMode && this.employee.empId === empId) {
      this.isEditMode = false;
      this.employee = new EmployeeModel();
    }
    this.successMessage = 'Employee deleted ✅';
    setTimeout(() => (this.successMessage = ''), 1500);
  }

  resetEmployee(form?: NgForm): void {
    this.employee = new EmployeeModel();
    form?.resetForm(this.employee);
    this.isEditMode = false;
  }

  trackByEmpId(_: number, emp: EmployeeModel): number {
    return emp.empId || 0;
  }
}