import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppErrorPageComponent } from './error-page.component';

describe('AppErrorPageComponent', () => {
  let component: AppErrorPageComponent;
  let fixture: ComponentFixture<AppErrorPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppErrorPageComponent]
    });
    fixture = TestBed.createComponent(AppErrorPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
