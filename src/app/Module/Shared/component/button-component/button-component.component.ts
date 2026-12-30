import { Component , Input} from '@angular/core';

@Component({
  selector: 'app-button-component',
  templateUrl: './button-component.component.html',
  styleUrls: ['./button-component.component.css']
})
export class ButtonComponent{
  @Input() title = '';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() variant: 'primary' | 'secondary' | 'delete' | 'nav' | 'edit' = 'primary';
  @Input() disabled = false;
  @Input() fullWidth = true;
  @Input() link?: string;
}
