import { Component, Input , Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'app-delet-component',
  templateUrl: './delet-component.component.html',
  styleUrls: ['./delet-component.component.css']
})
export class DeletComponent {

  // Идентификатор удаляемого элемента
  @Input() id?: string | number;

   // Событие, передающее `id` удаляемого элемента родительскому компоненту
  @Output() delete = new EventEmitter<string | number>()
  
  onDelete(): void {
    // Защита от отправки пустого идентификатора (учитываем, что id может быть равен 0)
    if (this.id === undefined || this.id === null) return;
  
  this.delete.emit(this.id);
  }
}
