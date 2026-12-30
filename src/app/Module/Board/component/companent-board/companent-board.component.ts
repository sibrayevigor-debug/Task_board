import { Component, Input, Output, EventEmitter } from '@angular/core';
import {
  CdkDragDrop,
  moveItemInArray,
  transferArrayItem
} from '@angular/cdk/drag-drop';

import { Task, Status, STATUS_LABELS } from '../../../../Models/task';

@Component({
  selector: 'app-companent-board',
  templateUrl: './companent-board.component.html',
  styleUrls: ['./companent-board.component.css']
})
export class CompanentBoard  {

  // Перечисление статусов для использования в шаблоне
  readonly status = Status;
  readonly statusLabels = STATUS_LABELS;

  // Входящий массив задач со статусом «В работе» от родительского компонента
  @Input() inProgressTask: Task[] | null = [];

  // Входящий массив задач со статусом «Завершено» от родительского компонента
  @Input() completedTask: Task[] | null = [];

  // Исходящее событие для передачи обновлённой задачи родителю при смене колонки
  @Output() update = new EventEmitter<Task>()

  onDrop(event: CdkDragDrop<Task[]>, newStatus: Status): void {
     // Если карточка перетащена внутри той же колонки — меняем только её позицию в массиве
    if(event.previousContainer === event.container){
      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
      return;
    }

    // Если карточка перенесена в другую колонку — мгновенно перемещаем её между массивами в UI
    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex,
    );

    // Создаём новый объект задачи с обновлённым статусом (не мутируя исходный объект напрямую)
    const updatedTask: Task ={
      ...event.item.data,
      status: newStatus
    }

    // Уведомляем родительский компонент о необходимости сохранить новый статус задачи
    this.update.emit(updatedTask);
  }
}
