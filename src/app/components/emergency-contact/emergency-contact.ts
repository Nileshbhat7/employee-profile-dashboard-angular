import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-emergency-contact',
  imports: [CommonModule],
  templateUrl: './emergency-contact.html',
  styleUrl: './emergency-contact.css'
})
export class EmergencyContact {

  employee: any;

  constructor(private employeeService: EmployeeService) {
    this.employee = this.employeeService.getEmployee();
  }

}