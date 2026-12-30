import { Component , Input} from '@angular/core';

@Component({
  selector: 'app-card-component',
  templateUrl: './card-component.component.html',
  styleUrls: ['./card-component.component.css']
})
export class CardComponent {
  @Input() title = '';
  @Input() centerTitle = false;
}
