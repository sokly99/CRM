import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseNumberFormat } from './case-number-format';

describe('CaseNumberFormat', () => {
  let component: CaseNumberFormat;
  let fixture: ComponentFixture<CaseNumberFormat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaseNumberFormat],
    }).compileComponents();

    fixture = TestBed.createComponent(CaseNumberFormat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
