import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaitCustomerReply } from './wait-customer-reply';

describe('WaitCustomerReply', () => {
  let component: WaitCustomerReply;
  let fixture: ComponentFixture<WaitCustomerReply>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaitCustomerReply],
    }).compileComponents();

    fixture = TestBed.createComponent(WaitCustomerReply);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
