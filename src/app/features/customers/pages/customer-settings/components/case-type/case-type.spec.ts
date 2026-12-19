import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseType } from './case-type';

describe('CaseType', () => {
  let component: CaseType;
  let fixture: ComponentFixture<CaseType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaseType],
    }).compileComponents();

    fixture = TestBed.createComponent(CaseType);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
