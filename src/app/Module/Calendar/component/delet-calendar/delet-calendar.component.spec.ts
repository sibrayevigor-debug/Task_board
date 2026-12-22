import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeletCalendarComponent } from './delet-calendar.component';

describe('DeletCalendarComponent', () => {
  let component: DeletCalendarComponent;
  let fixture: ComponentFixture<DeletCalendarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeletCalendarComponent]
    });
    fixture = TestBed.createComponent(DeletCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
