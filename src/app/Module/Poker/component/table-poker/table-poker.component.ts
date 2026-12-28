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
  @Input() currentUserId: string | number | null = null;

  @Output() revels = new EventEmitter<void>();
  @Output() reset = new EventEmitter<void>();
  @Output() cancelReveal = new EventEmitter<void>();

  get displayedVotes(): PokerVote[]{
    if (this.status === 'revealed') return this.voted;
    return this.voted.filter((vote)=> String(vote.userId) === String(this.currentUserId));
  }

    // Нажатие на кнопку вскрытия карт
  onReveal(): void {
    this.revels.emit();
  }

  // Нажатие на кнопку переголосования
  onReset(): void {
    this.reset.emit();
  }

  onCancelReveal(): void {
    this.cancelReveal.emit();
  }
}
