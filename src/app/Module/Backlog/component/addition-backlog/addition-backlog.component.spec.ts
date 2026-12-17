import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdditionBacklogComponent } from './addition-backlog.component';

describe('AdditionBacklogComponent', () => {
  let component: AdditionBacklogComponent;
  let fixture: ComponentFixture<AdditionBacklogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdditionBacklogComponent]
    });
    fixture = TestBed.createComponent(AdditionBacklogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
