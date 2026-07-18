import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-family-information',
  imports: [CommonModule],
  templateUrl: './family-information.html',
  styleUrl: './family-information.css'
})
export class FamilyInformation {

  employee: any;

  constructor(private employeeService: EmployeeService) {
    this.employee = this.employeeService.getEmployee();
  }

}
