import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablePokerComponent } from './table-poker.component';

describe('TablePokerComponent', () => {
  let component: TablePokerComponent;
  let fixture: ComponentFixture<TablePokerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TablePokerComponent]
    });
    fixture = TestBed.createComponent(TablePokerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
