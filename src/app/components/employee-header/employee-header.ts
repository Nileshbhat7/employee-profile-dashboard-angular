import { Component } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-header',
  imports: [],
  templateUrl: './employee-header.html',
  styleUrl: './employee-header.css',
})
export class EmployeeHeader {

  employee: any;

  constructor(private employeeService: EmployeeService) {
    this.employee = this.employeeService.getEmployee();
  }

}