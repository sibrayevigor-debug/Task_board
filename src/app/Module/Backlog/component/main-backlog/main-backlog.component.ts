import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { take } from 'rxjs/operators';

import { Task } from '../../../../Models/task'; 
import { User } from '../../../../Models/user';
import { loadTasks , createTask } from '../../../../Store/task/actions';
import { selectFilteredTasks , loadindSpinerTasks} from '../../../../Store/task/selectors';
import { selectAllUsers , selectCurrentUser ,} from '../../../../Store/user/selectors';

@Component({
  selector: 'app-main-backlog',
  templateUrl: './main-backlog.component.html',
  styleUrls: ['./main-backlog.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainBacklogComponent implements OnInit {

  constructor(
    private store: Store,
    private route: Router 
  ) {}

  //Поток отфильтрованных задач для отображения в списке Backlog
  tasks$: Observable<Task[]> = this.store.select(selectFilteredTasks);

  //Поток состояния загрузки задач (используется для показа спиннера)
  isLoading$: Observable<boolean> = this.store.select(loadindSpinerTasks);

  // Поток всех пользователей из стора
  users$: Observable<User[]> = this.store.select(selectAllUsers);

  //Поток данных текущего вошедшего пользователя (используется как автор задачи)
  currentUser$: Observable<User | null> = this.store.select(selectCurrentUser);

  //При инициализации компонента запрашиваем актуальные списки
  ngOnInit(): void {
    this.store.dispatch(loadTasks());
  }

  //Обработчик события создания новой задачи из дочернего компонента формы.
  onCreateTask(newTask: Omit<Task, 'id'>): void {
    this.store.dispatch(createTask({ task: newTask }));
  }

  onEditTask(task:Task ): void{
    this.route.navigate(['/tasks', task.id],{queryParams :{edit : true}});
  }
}
