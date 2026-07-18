import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience {

  employee: any;

  constructor(private employeeService: EmployeeService) {
    this.employee = this.employeeService.getEmployee();
  }

}