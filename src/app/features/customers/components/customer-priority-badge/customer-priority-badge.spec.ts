import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerPriorityBadge } from './customer-priority-badge';

describe('CustomerPriorityBadge', () => {
  let component: CustomerPriorityBadge;
  let fixture: ComponentFixture<CustomerPriorityBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerPriorityBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerPriorityBadge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
