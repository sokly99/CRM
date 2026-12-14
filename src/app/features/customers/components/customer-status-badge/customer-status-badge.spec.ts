import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerStatusBadge } from './customer-status-badge';

describe('CustomerStatusBadge', () => {
  let component: CustomerStatusBadge;
  let fixture: ComponentFixture<CustomerStatusBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerStatusBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerStatusBadge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
