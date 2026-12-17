import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainBacklogComponent } from './main-backlog.component';

describe('MainBacklogComponent', () => {
  let component: MainBacklogComponent;
  let fixture: ComponentFixture<MainBacklogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MainBacklogComponent]
    });
    fixture = TestBed.createComponent(MainBacklogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
