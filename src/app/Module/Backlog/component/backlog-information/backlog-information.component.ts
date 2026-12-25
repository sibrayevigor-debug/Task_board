import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest, Observable, switchMap, map, tap, filter } from 'rxjs';

import { Task,} from '../../../../Models/task';
import { User } from '../../../../Models/user';
import { loadTaskById, putTask, deletTask, patchTask } from '../../../../Store/task/actions';
import { 
    selectTaskById, 
    selectIsTaskReporter, 
    selectIsTaskAssignee} from '../../../../Store/task/selectors';
import { selectAllUsers, selectCurrentUser,  } from '../../../../Store/user/selectors';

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

  // Выносим поток валидного ID из параметров маршрута для переиспользования в селекторах
  private taskId$: Observable<string> = this.route.paramMap.pipe(
    map((params) => params.get('id')),
    filter((id): id is string => !!id)
  );

  // Получаем id задачи из параметров маршрута, запрашиваем её в Store и подписываемся на выборку по id
  task$: Observable<Task | undefined> = this.taskId$.pipe(
    tap((id) => this.store.dispatch(loadTaskById({ id }))),
    switchMap((id) => this.store.select(selectTaskById(id)))
  );

  // Проверяем, является ли текущий пользователь автором (reporter) задачи
  isReporter$:Observable<boolean> = this.taskId$.pipe(
    switchMap((id) => this.store.select(selectIsTaskReporter(id)))
  )

  // Проверяем, является ли текущий пользователь исполнителем (assignee) задачи
  isAssignee$: Observable<boolean> = this.taskId$.pipe(
    switchMap((id) => this.store.select(selectIsTaskAssignee(id)))
  );

  // Редактирование разрешаем только автору и только при активном параметре ?edit=true
  canEditReporter$:Observable<boolean> = combineLatest([
    this.isReporter$,
    this.isEditing$, 
  ]).pipe(
      map(([isReporter, isEditing]) => isReporter && isEditing)
  );

  // Проверяем, является ли текущий пользователь исполнителем (assignee) задачи
  canEditAssignee$: Observable<boolean> = combineLatest([
    this.isAssignee$,
    this.isEditing$,
    this.isReporter$
  ]).pipe(
    map(([isAssignee, isEditing, isReporter]) => isAssignee && isEditing && !isReporter)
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
