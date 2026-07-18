import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  employee = {
    name: 'John Doe',
    team: 'UI/UX Design Team',
    designation: 'Web Designer',
    employeeId: 'FT-0001',
    dateOfJoin: '1 Jan 2013',

    contact: {
      phone: '9876543210',
      email: 'johndoe@example.com',
      birthday: '24 July',
      address: '1861 Bayonne Ave, Manchester Township',
      gender: 'Male',
      reportsTo: 'Jeffery Lalor'
    },

    personal: [
  { label: 'Passport No.', value: '9876543210' },
  { label: 'Passport Exp Date.', value: '9876543210' },
  { label: 'Tel', value: '9876543210' },
  { label: 'Nationality', value: 'Indian' },
  { label: 'Religion', value: 'Christian' },
  { label: 'Marital Status', value: 'Married' },
  { label: 'Employment of spouse', value: 'No' },
  { label: 'No. of children', value: '2' }
],

    emergencyContacts: [
      {
        title: 'Primary',
        name: 'John Doe',
        relationship: 'Father',
        phone: '9876543210, 9876543210'
      },
      {
        title: 'Secondary',
        name: 'Karen Wills',
        relationship: 'Brother',
        phone: '9876543210, 9876543210'
      }
    ],

    bank: [
      { label: 'Bank name', value: 'ICICI Bank' },
      { label: 'Bank account No.', value: '159843014641' },
      { label: 'IFSC Code', value: 'ICI24504' },
      { label: 'PAN No', value: 'TC000Y56' }
    ],

    family: [
      {
        name: 'Leo',
        relationship: 'Brother',
        dob: 'Feb 16th, 2019',
        phone: '9876543210'
      }
    ],

    education: [
      {
        college: 'International College of Arts and Science (UG)',
        degree: 'Bsc Computer Science',
        year: '2000 - 2003'
      },
      {
        college: 'International College of Arts and Science (PG)',
        degree: 'Msc Computer Science',
        year: '2003 - 2005'
      }
    ],

    experience: [
  {
    company: 'Zen Corporation',
    designation: 'Web Designer',
    duration: 'Jan 2013 - Present (5 years 2 months)'
  },
  {
    company: 'Ron-tech',
    designation: 'Web Designer',
    duration: 'Jan 2010 - Jan 2013 (3 years)'
  },
  {
    company: 'Dalt Technology',
    designation: 'Web Designer',
    duration: 'Jan 2008 - Jan 2010 (2 years)'
  }
]
  };

  getEmployee() {
    return this.employee;
  }
}
