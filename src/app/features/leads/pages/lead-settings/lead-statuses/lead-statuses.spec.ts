import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadStatuses } from './lead-statuses';

describe('LeadStatuses', () => {
  let component: LeadStatuses;
  let fixture: ComponentFixture<LeadStatuses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeadStatuses],
    }).compileComponents();

    fixture = TestBed.createComponent(LeadStatuses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
