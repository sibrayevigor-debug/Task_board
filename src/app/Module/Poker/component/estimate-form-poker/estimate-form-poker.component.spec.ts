import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstimateFormPokerComponent } from './estimate-form-poker.component';

describe('EstimateFormPokerComponent', () => {
  let component: EstimateFormPokerComponent;
  let fixture: ComponentFixture<EstimateFormPokerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EstimateFormPokerComponent]
    });
    fixture = TestBed.createComponent(EstimateFormPokerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
