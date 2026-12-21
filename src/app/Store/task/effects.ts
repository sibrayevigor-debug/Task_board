import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import {ApiTaskService } from '../../Serves/api-task-service/api-task-service.service';
import * as TaskActions from './actions';

@Injectable()
export class TasksEffects {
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

  loadTasks$ = createEffect(()=>
    this.actions$.pipe(ofType(TaskActions.loadTasks),
      switchMap(() => this.apiService.getItems().pipe(
        map((loadTasks) => TaskActions.loadTasksSuccess({tasks:loadTasks})),
        catchError((error)=> of(TaskActions.loadTasksFailure({error})))
        )
      )
    )
  );

  deleteTasks$ = createEffect(()=>
    this.actions$.pipe(ofType(TaskActions.deletTask),
      mergeMap(({ id }) => this.apiService.deletItem(id).pipe(
        map(() => TaskActions.deletTaskSuccess({id})),
        catchError((error) => of(TaskActions.deletTaskFailure({error})))
        )
      )
    )
  );

  putTasks$ = createEffect(()=>
    this.actions$.pipe(ofType(TaskActions.putTask),
      mergeMap(({task }) => this.apiService.putItem(task).pipe(
        map((putTasks) => TaskActions.putTaskSuccess({task:putTasks})),
        catchError((error) => of(TaskActions.putTaskFailure({error})))
        )
      )
    )
  );

  constructor(
    private actions$: Actions, 
    private apiService: ApiTaskService 
  ) {}
}