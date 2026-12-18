import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoadingSpinerComponentComponent } from './loading-spiner-component.component';

describe('LoadingSpinerComponentComponent', () => {
  let component: LoadingSpinerComponentComponent;
  let fixture: ComponentFixture<LoadingSpinerComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LoadingSpinerComponentComponent]
    });
    fixture = TestBed.createComponent(LoadingSpinerComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
