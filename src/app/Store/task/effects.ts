import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap, tap} from 'rxjs/operators';

import { ToastService } from '../../Serves/toast-service.service/toast-service.service'; 
import { ApiTaskService } from '../../Serves/api-service/api-task-service/api-task-service.service';
import * as TaskActions from './actions';

@Injectable()
export class TasksEffects {

// --- СОЗДАНИЕ ЗАДАЧИ ---
  // Эффект слушает поток всех действий (actions$) в приложении
  createTask$ = createEffect(() =>
    this.actions$.pipe(ofType(TaskActions.createTask),
      // Вызываем асинхронный метод сервиса для сохранения задачи
      mergeMap(({ task }) => this.apiService.setItem(task).pipe(
          // Если запрос прошёл успешно — возвращаем новое действие createTaskSuccess с готовой задачей
          map((createdTask) => TaskActions.createTaskSuccess({ task: createdTask })),
          // Если запрос упал — перехватываем ошибку и возвращаем действие createTaskFailure 
          catchError((error) => of(TaskActions.createTaskFailure({ error })))
        )
      )
    )
  );

// --- ЗАПРОС ЗАДАЧИ ---
  loadTaskByIdTask$ = createEffect(() =>
    this.actions$.pipe(ofType(TaskActions.loadTaskById),
      // switchMap отменит предыдущий запрос, если пользователь быстро кликает по разным задачам
      switchMap(({ id }) => this.apiService.getItemById(id).pipe(
          // Если запрос прошёл успешно — возвращаем новое действие createTaskSuccess с готовой задачей
          map(( loadTaskByIdTask) => TaskActions.loadTaskByIdSuccess({ task:  loadTaskByIdTask })),
          // Если запрос упал — перехватываем ошибку и возвращаем действие createTaskFailure 
          catchError((error) => of(TaskActions.loadTaskByIdFailure({ error })))
        )
      )
    )
  );

// --- ЗАГРУЗКА ВСЕХ ЗАДАЧ ---
  loadTasks$ = createEffect(()=>
    this.actions$.pipe(ofType(TaskActions.loadTasks),
      switchMap(() => this.apiService.getItems().pipe(
        map((loadTasks) => TaskActions.loadTasksSuccess({tasks:loadTasks})),
        catchError((error)=> of(TaskActions.loadTasksFailure({error})))
        )
      )
    )
  );

// --- УДАЛЕНИЕ ЗАДАЧИ ---
  deleteTasks$ = createEffect(()=>
    this.actions$.pipe(ofType(TaskActions.deletTask),
      mergeMap(({ id }) => this.apiService.deletItem(id).pipe(
        map(() => TaskActions.deletTaskSuccess({id})),
        catchError((error) => of(TaskActions.deletTaskFailure({error})))
        )
      )
    )
  );

// --- ПОЛНОЕ ИЗМЕНЕНИЕ ЗАДАЧИ ---
  putTasks$ = createEffect(()=>
    this.actions$.pipe(ofType(TaskActions.putTask),
      mergeMap(({task }) => this.apiService.putItem(task).pipe(
        map((putTasks) => TaskActions.putTaskSuccess({task:putTasks})),
        catchError((error) => of(TaskActions.putTaskFailure({error})))
        )
      )
    )
  );

// --- ИЗМЕНЕНИЕ ЗАДАЧИ ---
  patchTasks$ = createEffect(()=>
    this.actions$.pipe(ofType(TaskActions.patchTask),
       mergeMap(({task}) => this.apiService.patchItem(task.id, task.status).pipe(
        map(() => TaskActions.patchTaskSuccess({task})),
        catchError((error) => of(TaskActions.patchTaskFailure({error})))
        )
      )
    )
  );

// --- УВЕДОМЛЕНИЯ (TOASTS) ОБ УСПЕШНЫХ ОПЕРАЦИЯХ ---
<<<<<<< HEAD
  taskSuccessToast$ = createEffect(()=>
  this.actions$.pipe(ofType(
    TaskActions.createTaskSuccess,
    TaskActions.deletTaskSuccess,
    TaskActions.putTaskSuccess,
    TaskActions.patchTaskSuccess
  ),
  tap((action) =>{
    switch (action.type){
      case TaskActions.createTaskSuccess.type:
        this.toastService.showToast('Task successfully created');
        break;
      case TaskActions.deletTaskSuccess.type:
        this.toastService.showToast('Task successfully deleted');
        break;
      case TaskActions.putTaskSuccess.type:
        this.toastService.showToast('Task successfully put')
        break;
      case TaskActions.patchTaskSuccess.type:
        this.toastService.showToast('Task successfully patched')
        break;
      }
    } )
   ),
   {dispatch: false}
  );
=======
taskSuccessToast$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        TaskActions.createTaskSuccess,
        TaskActions.deletTaskSuccess,
        TaskActions.putTaskSuccess,
        TaskActions.patchTaskSuccess
      ),
      tap((action) => {
        switch (action.type) {
          case TaskActions.createTaskSuccess.type:
            this.toastService.showToast(
              $localize`:@@taskCreatedSuccessToast:Task successfully created`
            );
            break;
          case TaskActions.deletTaskSuccess.type:
            this.toastService.showToast(
              $localize`:@@taskDeletedSuccessToast:Task successfully deleted`
            );
            break;
          case TaskActions.putTaskSuccess.type:
            this.toastService.showToast(
              $localize`:@@taskUpdatedSuccessToast:Task successfully updated`
            );
            break;
          case TaskActions.patchTaskSuccess.type:
            this.toastService.showToast(
              $localize`:@@taskPatchedSuccessToast:Task successfully patched`
            );
            break;
        }
      })
    ),
  { dispatch: false }
);
>>>>>>> Добавление-возможности-оставлять-комментарии-к-задачам

// --- УВЕДОМЛЕНИЯ (TOASTS) ОБ ОШИБКАХ ---
taskFailureToast$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        TaskActions.createTaskFailure,
        TaskActions.deletTaskFailure,
        TaskActions.loadTaskByIdFailure,
        TaskActions.loadTasksFailure,
        TaskActions.putTaskFailure,
        TaskActions.patchTaskFailure
      ),
      tap(({ error }) => {
        const message =
          error?.message ||
          $localize`:@@taskGenericErrorToast:An error occurred while working with task`;
        this.toastService.showToast(message);
      })
    ),
  { dispatch: false }
);
  
  constructor(
    private actions$: Actions, 
    private apiService: ApiTaskService,
    private toastService:ToastService
  ) {}
}