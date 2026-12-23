import { Component, Input , Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'app-delet-calendar',
  templateUrl: './delet-calendar.component.html',
  styleUrls: ['./delet-calendar.component.css']
})
export class DeletCalendarComponent {

  @Input() id?: string | number;
  @Output() delete = new EventEmitter<string | number>()
  
  onDelete(): void {
    if (this.id === undefined || this.id === null) return;
  
  this.delete.emit(this.id);
  }

}
