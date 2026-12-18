import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeletBacklogComponent } from './delet-backlog.component';

describe('DeletBacklogComponent', () => {
  let component: DeletBacklogComponent;
  let fixture: ComponentFixture<DeletBacklogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeletBacklogComponent]
    });
    fixture = TestBed.createComponent(DeletBacklogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
