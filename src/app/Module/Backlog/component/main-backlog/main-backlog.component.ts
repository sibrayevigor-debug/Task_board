import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Router, ActivatedRoute } from '@angular/router'; // Добавлен ActivatedRoute
import { map } from 'rxjs/operators';

import { Task } from '../../../../Models/task'; 
import { User } from '../../../../Models/user';
import { loadTasks, createTask } from '../../../../Store/task/actions';
import { selectFilteredTasks, loadindSpinerTasks } from '../../../../Store/task/selectors';
import { selectAllUsers, selectCurrentUser } from '../../../../Store/user/selectors';

@Component({
  selector: 'app-main-backlog',
  templateUrl: './main-backlog.component.html',
  styleUrls: ['./main-backlog.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainBacklogComponent implements OnInit {

  constructor(
    private store: Store,
    private route: Router,
    private activatedRoute: ActivatedRoute // Внедряем ActivatedRoute
  ) {}

  readonly activeTaskTooltip = $localize`:@@backlogActiveTaskTooltip:Dblclick on an element to edit it if you are the reporter or assignee executing the task`;
  readonly inactiveTaskTooltip = $localize`:@@backlogInactiveTaskTooltip:Click on an item to view`;

  // Поток отфильтрованных задач для отображения в списке Backlog
  tasks$: Observable<Task[]> = this.store.select(selectFilteredTasks);

  // Поток состояния загрузки задач
  isLoading$: Observable<boolean> = this.store.select(loadindSpinerTasks);

  // Поток всех пользователей из стора
  users$: Observable<User[]> = this.store.select(selectAllUsers);

  // Поток данных текущего вошедшего пользователя
  currentUser$: Observable<User | null> = this.store.select(selectCurrentUser);

  // Реактивный поток режима редактирования (мгновенно обновляет OnPush при смене queryParams)
  isEditMode$: Observable<boolean> = this.activatedRoute.queryParams.pipe(
    map(params => params['edit'] === 'true')
  );

  ngOnInit(): void {
    this.store.dispatch(loadTasks());
  }

  onCreateTask(newTask: Omit<Task, 'id'>): void {
    this.store.dispatch(createTask({ task: newTask }));
  }

  onEditTask(task: Task): void {
    this.route.navigate(['/tasks', task.id], { queryParams: { edit: true } });
  }
}
