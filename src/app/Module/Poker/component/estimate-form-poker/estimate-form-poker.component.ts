import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { PokerCard, VoteUser } from '../../../../Models/poker';

@Component({
  selector: 'app-estimate-form-poker',
  templateUrl: './estimate-form-poker.component.html',
  styleUrls: ['./estimate-form-poker.component.css']
})
export class EstimateFormPokerComponent {

  @Input({required: true}) form!: FormGroup;
  @Input() average: number | null = null;
  @Input() max: number | null = null;
  @Input() min: number | null = null;
  @Input() maxUser: VoteUser[] = [];
  @Input() minUser: VoteUser[] = [];
  @Input() specialUsers: VoteUser<PokerCard>[] = [];
  @Input() loading = false;
  @Input() isReporter: boolean = false;
  @Input() isBlocked: boolean = false;

  @Output() submitEstimate = new EventEmitter<void>();

  private readonly deck = Object.values(PokerCard);

  // Обработка отправки формы
  onSubmit(): void {
    this.submitEstimate.emit();
  }

  get isRangeInvalid(): boolean {
    if (this.min === null || this.min === undefined || this.max === null || this.max === undefined) {
    return true;
    }

    const minIndex = this.deck.indexOf(String(this.min) as PokerCard);
    const maxIndex = this.deck.indexOf(String(this.max) as PokerCard);

    return (maxIndex - minIndex) > 1;
  }

  
}
