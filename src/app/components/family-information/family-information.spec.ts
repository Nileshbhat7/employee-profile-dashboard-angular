import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FamilyInformation } from './family-information';

describe('FamilyInformation', () => {
  let component: FamilyInformation;
  let fixture: ComponentFixture<FamilyInformation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FamilyInformation],
    }).compileComponents();

    fixture = TestBed.createComponent(FamilyInformation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
