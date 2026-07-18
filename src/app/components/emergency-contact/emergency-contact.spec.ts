import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmergencyContact } from './emergency-contact';

describe('EmergencyContact', () => {
  let component: EmergencyContact;
  let fixture: ComponentFixture<EmergencyContact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmergencyContact],
    }).compileComponents();

    fixture = TestBed.createComponent(EmergencyContact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
