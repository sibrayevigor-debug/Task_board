import { Component, Input , Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'app-delet-backlog',
  templateUrl: './delet-backlog.component.html',
  styleUrls: ['./delet-backlog.component.css']
})
export class DeletBacklogComponent {

@Input() id?: string | number;
@Output() delete = new EventEmitter<string | number>()

   onDelete(): void {
    if (this.id === undefined || this.id === null) return;

    this.delete.emit(this.id);
   }
}
