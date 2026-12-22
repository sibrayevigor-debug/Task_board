import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformationCalendarComponent } from './information-calendar.component';

describe('InformationCalendarComponent', () => {
  let component: InformationCalendarComponent;
  let fixture: ComponentFixture<InformationCalendarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InformationCalendarComponent]
    });
    fixture = TestBed.createComponent(InformationCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
