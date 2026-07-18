import { Component } from '@angular/core';

import { EmployeeHeader } from './components/employee-header/employee-header';
import { NavigationTabs } from './components/navigation-tabs/navigation-tabs';
import { PersonalInformation } from './components/personal-information/personal-information';
import { EmergencyContact } from './components/emergency-contact/emergency-contact';
import { BankInformation } from './components/bank-information/bank-information';
import { FamilyInformation } from './components/family-information/family-information';
import { Education } from './components/education/education';
import { Experience } from './components/experience/experience';

@Component({
  selector: 'app-root',
  imports: [
    EmployeeHeader,
    NavigationTabs,
    PersonalInformation,
    EmergencyContact,
    BankInformation,
    FamilyInformation,
    Education,
    Experience
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}