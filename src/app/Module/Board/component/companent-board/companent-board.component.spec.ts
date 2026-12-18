import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanentBoardComponent } from './companent-board.component';

describe('CompanentBoardComponent', () => {
  let component: CompanentBoardComponent;
  let fixture: ComponentFixture<CompanentBoardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CompanentBoardComponent]
    });
    fixture = TestBed.createComponent(CompanentBoardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
