import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadAssignment } from './lead-assignment';

describe('LeadAssignment', () => {
  let component: LeadAssignment;
  let fixture: ComponentFixture<LeadAssignment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeadAssignment],
    }).compileComponents();

    fixture = TestBed.createComponent(LeadAssignment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
