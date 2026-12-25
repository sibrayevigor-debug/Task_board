import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PokerVote } from '../../../../Models/poker';

@Component({
  selector: 'app-table-poker',
  templateUrl: './table-poker.component.html',
  styleUrls: ['./table-poker.component.css']
})
export class TablePokerComponent {

  @Input() voted: PokerVote[]=[];
  @Input() status: 'voted' | 'revealed' = 'voted';

  @Output() revels = new EventEmitter<void>();
  @Output() reset = new EventEmitter<void>();

}
