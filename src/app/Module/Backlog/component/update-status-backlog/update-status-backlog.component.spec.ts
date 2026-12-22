import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateStatusBacklogComponent } from './update-status-backlog.component';

describe('UpdateStatusBacklogComponent', () => {
  let component: UpdateStatusBacklogComponent;
  let fixture: ComponentFixture<UpdateStatusBacklogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpdateStatusBacklogComponent]
    });
    fixture = TestBed.createComponent(UpdateStatusBacklogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
