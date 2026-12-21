import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdditionLoginComponent } from './addition-login.component';

describe('AdditionLoginComponent', () => {
  let component: AdditionLoginComponent;
  let fixture: ComponentFixture<AdditionLoginComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdditionLoginComponent]
    });
    fixture = TestBed.createComponent(AdditionLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
