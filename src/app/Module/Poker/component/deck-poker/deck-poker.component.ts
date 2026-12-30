import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PokerCard } from '../../../../Models/poker';

@Component({
  selector: 'app-deck-poker',
  templateUrl: './deck-poker.component.html',
  styleUrls: ['./deck-poker.component.css']
})
export class DeckPokerComponent {
  @Input() cards: PokerCard[]=[];
  @Input() disable = false;

  @Output() selectCards = new EventEmitter<PokerCard>();
}
