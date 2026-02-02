import { Component, EventEmitter, Input, Output } from '@angular/core';
import { EmployeeModel } from '../../models/Employee.model';

@Component({
  selector: 'app-employee-detail-row',
  imports: [],
  templateUrl: './employee-detail-row.html',
  styleUrl: './employee-detail-row.css',
  standalone:true
})
export class EmployeeDetailRow {
@Component({
  selector: 'app-employee-detail-row',
  standalone: true,
  templateUrl: './employee-row-detail.component.html',
  styleUrls: ['./employee-row-detail.component.css'],
})
  @Input({ required: true }) emp!: EmployeeModel;

  @Input() active = false;

  @Output() editOutput = new EventEmitter<EmployeeModel>();

  @Output() removeOutput = new EventEmitter<number>();

  
 @Output() select = new EventEmitter<EmployeeModel>();

onCardClick() {
  this.select.emit(this.emp);
}


onEditClick() {
    this.editOutput.emit(this.emp);
  }

onDeleteClick() {
    this.removeOutput.emit(this.emp.empId || 0);
  }
}

