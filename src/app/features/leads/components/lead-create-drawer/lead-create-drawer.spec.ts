import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadCreateDrawer } from './lead-create-drawer';

describe('LeadCreateDrawer', () => {
  let component: LeadCreateDrawer;
  let fixture: ComponentFixture<LeadCreateDrawer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeadCreateDrawer],
    }).compileComponents();

    fixture = TestBed.createComponent(LeadCreateDrawer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
