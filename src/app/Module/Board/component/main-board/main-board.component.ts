import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import {  Observable } from 'rxjs';

import { Task,} from '../../../../Models/task';
import { loadTasks } from '../../../../Store/task/actions';
import {
  selectInProgressTasks,
  selectCompletedTasks,
  selectFilteredTasks,
  loadindSpinerTasks
} from '../../../../Store/task/selectors';

import { patchTask } from '../../../../Store/task/actions';

@Component({
  selector: 'app-main-board',
  templateUrl: './main-board.component.html',
  styleUrls: ['./main-board.component.css']
})
export class MainBoardComponent implements OnInit {

  // Поток задач со статусом «В работе» из NgRx Store
  inProgressTask$: Observable<Task[]> = this.store.select(selectInProgressTasks);

   // Поток задач со статусом «Завершено» из NgRx Store
  completedTask$: Observable<Task[]> = this.store.select(selectCompletedTasks);

  // Поток состояния загрузки для отображения спиннера
  isLoading$: Observable<boolean> = this.store.select(loadindSpinerTasks);

  constructor(private store: Store) { }

   ngOnInit(): void {
    // Загружаем актуальный список задач при открытии доски
    this.store.dispatch(loadTasks())
  }

  // Обрабатывает событие обновления статуса задачи после перетаскивания (Drag & Drop)
  onDrop(task: Task): void {
    this.store.dispatch(patchTask({ task }));
  }

}
