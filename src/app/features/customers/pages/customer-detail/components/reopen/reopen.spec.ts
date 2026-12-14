import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reopen } from './reopen';

describe('Reopen', () => {
  let component: Reopen;
  let fixture: ComponentFixture<Reopen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reopen],
    }).compileComponents();

    fixture = TestBed.createComponent(Reopen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
