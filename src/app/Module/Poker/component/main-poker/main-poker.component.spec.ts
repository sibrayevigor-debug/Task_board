import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainPokerComponent } from './main-poker.component';

describe('MainPokerComponent', () => {
  let component: MainPokerComponent;
  let fixture: ComponentFixture<MainPokerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MainPokerComponent]
    });
    fixture = TestBed.createComponent(MainPokerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
