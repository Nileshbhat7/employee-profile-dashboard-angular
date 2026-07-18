import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-bank-information',
  imports: [CommonModule],
  templateUrl: './bank-information.html',
  styleUrl: './bank-information.css'
})
export class BankInformation {

  employee: any;

  constructor(private employeeService: EmployeeService) {
    this.employee = this.employeeService.getEmployee();
  }

}