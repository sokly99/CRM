import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadSummary } from './lead-summary';

describe('LeadSummary', () => {
  let component: LeadSummary;
  let fixture: ComponentFixture<LeadSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeadSummary],
    }).compileComponents();

    fixture = TestBed.createComponent(LeadSummary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
