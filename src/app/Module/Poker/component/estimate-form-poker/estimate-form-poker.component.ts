import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-estimate-form-poker',
  templateUrl: './estimate-form-poker.component.html',
  styleUrls: ['./estimate-form-poker.component.css']
})
export class EstimateFormPokerComponent {

  @Input({required: true}) form!: FormGroup;
  @Input() average: number | null = null;
  @Input() loading = false;
  @Input() isReporter: boolean = false;
  @Input() isBlocked: boolean = false;


  @Output() submitEstimate = new EventEmitter<void>();

  // Обработка отправки формы
  onSubmit(): void {
    this.submitEstimate.emit();
  }
}
