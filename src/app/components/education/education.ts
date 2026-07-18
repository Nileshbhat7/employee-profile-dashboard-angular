import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-education',
  imports: [CommonModule],
  templateUrl: './education.html',
  styleUrl: './education.css'
})
export class Education {

  employee: any;

  constructor(private employeeService: EmployeeService) {
    this.employee = this.employeeService.getEmployee();
  }

}