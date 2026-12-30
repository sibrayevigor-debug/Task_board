import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeckPokerComponent } from './deck-poker.component';

describe('DeckPokerComponent', () => {
  let component: DeckPokerComponent;
  let fixture: ComponentFixture<DeckPokerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeckPokerComponent]
    });
    fixture = TestBed.createComponent(DeckPokerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
