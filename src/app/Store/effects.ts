import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { StorageServices } from '../Serves/storage-service/storage-services.service';
import * as TaskActions from './actions';

@Injectable()
export class TasksEffects {
  // Эффект слушает поток всех действий (actions$) в приложении
  createTask$ = createEffect(() =>
    this.actions$.pipe(ofType(TaskActions.createTask),
      
      // Вызываем асинхронный метод сервиса для сохранения задачи
      mergeMap(({ task }) => this.storageService.setItem(task).pipe(
          // Если запрос прошёл успешно — возвращаем новое действие createTaskSuccess с готовой задачей
          map((createdTask) => TaskActions.createTaskSuccess({ task: createdTask })),
          // Если запрос упал — перехватываем ошибку и возвращаем действие createTaskFailure 
          catchError((error) => of(TaskActions.createTaskFailure({ error })))
        )
      )
    )
  );

  loadTaskByIdTask$ = createEffect(() =>
    this.actions$.pipe(ofType(TaskActions.loadTaskById),
      // switchMap отменит предыдущий запрос, если пользователь быстро кликает по разным задачам
      switchMap(({ id }) => this.storageService.getTaskById(id ).pipe(
          // Если запрос прошёл успешно — возвращаем новое действие createTaskSuccess с готовой задачей
          map(( loadTaskByIdTask) => TaskActions.loadTaskByIdSuccess({ task:  loadTaskByIdTask })),
          // Если запрос упал — перехватываем ошибку и возвращаем действие createTaskFailure 
          catchError((error) => of(TaskActions.loadTaskByIdFailure({ error })))
        )
      )
    )
  );

  loadTasks$ = createEffect(()=>
    this.actions$.pipe(ofType(TaskActions.loadTasks),
      switchMap(() => this.storageService.loadTask().pipe(
        map((loadTasks) => TaskActions.loadTasksSuccess({tasks:loadTasks})),
        catchError((error)=> of(TaskActions.loadTasksFailure({error})))
        )
      )
    )
  );



  constructor(
    private actions$: Actions, 
    private storageService: StorageServices 
  ) {}
}