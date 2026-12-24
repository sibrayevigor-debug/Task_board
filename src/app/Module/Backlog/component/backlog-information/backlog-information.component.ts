import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import {combineLatest, EMPTY, Observable, switchMap, map} from 'rxjs';

import { Task,} from '../../../../Models/task';
import { User } from '../../../../Models/user';
import { loadTaskById, putTask, deletTask, patchTask } from '../../../../Store/task/actions';
import { selectTaskById } from '../../../../Store/task/selectors';
import { selectAllUsers, selectCurrentUser } from '../../../../Store/user/selectors';

@Component({
  selector: 'app-backlog-information',
  templateUrl: './backlog-information.component.html',
  styleUrls: ['./backlog-information.component.css']
})
export class BacklogInformationComponent {

  //Зависимости (все в едином стиле через inject)
  private route = inject(ActivatedRoute);
  private store = inject(Store);
  private router = inject(Router);
  
  // Поток со списком всех пользователей из NgRx Store
  users$: Observable<User[]> = this.store.select(selectAllUsers);

  // Поток с текущим авторизованным пользователем
  currentUser$: Observable<User | null> = this.store.select(selectCurrentUser);

  // Определяем, включён ли режим редактирования по query-параметру ?edit=true в URL
  isEditing$: Observable<boolean> = this.route.queryParamMap.pipe(map(params => params.get('edit') === 'true'));

  // Получаем id задачи из параметров маршрута, запрашиваем её в Store и подписываемся на выборку по id
  task$: Observable<Task| undefined> = this.route.paramMap.pipe(switchMap(params => {
    const id = params.get('id');
    if (!id)  return EMPTY;
    this.store.dispatch(loadTaskById({id}));
    return this.store.select(selectTaskById(id));
  }));

  // Проверяем, является ли текущий пользователь автором (reporter) задачи
  isReporter$:Observable<boolean> = combineLatest([
    this.currentUser$,
    this.task$
  ]).pipe(
      map(([currentUser, task]) =>{
        if (!currentUser || !task){
          return false
        }
        return currentUser.name === task.reporter?.name
      })
  )

  // Редактирование разрешаем только автору и только при активном параметре ?edit=true
  canEditReporter$:Observable<boolean> = combineLatest([
    this.isReporter$,
    this.isEditing$, 
  ]).pipe(
      map(([isReporter, isEditing]) => isReporter && isEditing)
  );

  // Проверяем, является ли текущий пользователь исполнителем (assignee) задачи
  canEditAssignee$: Observable<boolean> = combineLatest([
    this.currentUser$,
    this.isEditing$,
    this.task$,
    this.isReporter$
  ]).pipe(
    map(([currentUser, isEditing, task, isReporter]) => {
      if (!currentUser || !isEditing || !task || isReporter) return false;
      return !!task.assignee?.some(u => u.name === currentUser.name);
    })
  );
  
  // Сохраняет изменения задачи и убирает query-параметры (выходит из режима ?edit=true)
  onSaveTask(updatedTask: Task): void {
    this.store.dispatch(putTask({ task: updatedTask }));
    this.router.navigate([],{relativeTo: this.route, queryParams:{}})
  }

  // Смена статуса задачи (для исполнителя) и выход из режима ?edit=true
  onUpdateStatus(updatedTask: Task): void {
    this.store.dispatch(patchTask({ task: updatedTask }));
    this.router.navigate([], { relativeTo: this.route, queryParams: {} });
  }
   
  // Удаляет задачу по id и перенаправляет пользователя на общий список задач
  onDeleteTask(id: string | number): void {
    this.store.dispatch(deletTask({ id }));
    this.router.navigate(['/tasks']);
  }
}
