import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-form-input-component',
  templateUrl: './form-input-component.component.html',
  styleUrls: ['./form-input-component.component.css']
})
export class FormInputComponent {
  @Input() control!: FormControl;
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type: 'text' | 'date' | 'password' | 'email' = 'text';
  @Input() inputId = '';
}
