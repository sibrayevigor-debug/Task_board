import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BacklogInformationComponent } from './backlog-information.component';

describe('BacklogInformationComponent', () => {
  let component: BacklogInformationComponent;
  let fixture: ComponentFixture<BacklogInformationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BacklogInformationComponent]
    });
    fixture = TestBed.createComponent(BacklogInformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
