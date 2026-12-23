import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeletComponentComponent } from './delet-component.component';

describe('DeletComponentComponent', () => {
  let component: DeletComponentComponent;
  let fixture: ComponentFixture<DeletComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeletComponentComponent]
    });
    fixture = TestBed.createComponent(DeletComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
