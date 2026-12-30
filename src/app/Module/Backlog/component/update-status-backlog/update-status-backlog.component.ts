import { Component, Input, Output, EventEmitter } from '@angular/core';

import { Task, Status } from '../../../../Models/task';

@Component({
  selector: 'app-update-status-backlog',
  templateUrl: './update-status-backlog.component.html',
  styleUrls: ['./update-status-backlog.component.css']
})
export class UpdateStatusBacklogComponent {

  // Делаем enum Status доступным в HTML-шаблоне для проверки текущего статуса 
  readonly Status = Status;

  //Текущая задача, статус которой нужно отображать и менять 
  @Input() task!: Task;

  // Отправляет родителю копию задачи с обновлённым статусом 
  @Output() updateStatus = new EventEmitter<Task>();

  //Обработчик изменения состояния чекбокса.
  //Определяет новый статус и уведомляет родительский компонент.
  onStatusChange(event: Event): void {

    if (!this.task) return;

    // Получаем состояние флага из целевого HTML-элемента (чекбокса)
    const isChecked = (event.target as HTMLInputElement).checked;

    // Выбираем новый статус в зависимости от того, отмечен чекбокс или нет
    const newStatus = isChecked ? Status.Completed : Status.InProgress;
    
    // Отправляем родителю новый объект задачи (не мутируя исходный this.task)
    this.updateStatus.emit({
      ...this.task,
      status: newStatus
    });
  }
}
