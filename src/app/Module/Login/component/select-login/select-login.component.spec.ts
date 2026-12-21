import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectLoginComponent } from './select-login.component';

describe('SelectLoginComponent', () => {
  let component: SelectLoginComponent;
  let fixture: ComponentFixture<SelectLoginComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SelectLoginComponent]
    });
    fixture = TestBed.createComponent(SelectLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
