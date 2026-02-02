import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeDetailRow } from './employee-detail-row';

describe('EmployeeDetailRow', () => {
  let component: EmployeeDetailRow;
  let fixture: ComponentFixture<EmployeeDetailRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeDetailRow]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeDetailRow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
