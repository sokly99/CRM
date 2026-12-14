import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadIndustries } from './lead-industries';

describe('LeadIndustries', () => {
  let component: LeadIndustries;
  let fixture: ComponentFixture<LeadIndustries>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeadIndustries],
    }).compileComponents();

    fixture = TestBed.createComponent(LeadIndustries);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
