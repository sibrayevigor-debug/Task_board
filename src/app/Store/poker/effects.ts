import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, mergeMap, map, concatMap, switchMap, tap} from 'rxjs/operators';

import { ToastService } from '../../Serves/toast-service.service/toast-service.service'; 
import { ApiTaskService } from '../../Serves/api-service/api-task-service/api-task-service.service';
import { ApiPokerService } from '../../Serves/api-service/api-poker-service/api-poker-service.service';
import * as PokerActions from './actions';

@Injectable()
export class PokersEffects {

// --- ЗАПРОС СЕССИИ ---
  loadSessionByTaskId$ = createEffect(() =>
    this.actions$.pipe(ofType(PokerActions.loadSessionByTaskId),
      // switchMap отменит предыдущий запрос, если пользователь быстро кликает по разным задачам
      switchMap(({ taskId }) => this.apiPokerService.getSessionByTaskId(taskId).pipe(
          // Если запрос прошёл успешно — возвращаем новое действие createTaskSuccess с готовой задачей
          map(( loadSessionByTaskId ) => PokerActions.loadSessionByTaskIdSuccess({ session :  loadSessionByTaskId })),
          // Если запрос упал — перехватываем ошибку и возвращаем действие createTaskFailure 
          catchError((error) => of(PokerActions.loadSessionByTaskIdFailure ({ error })))
        )
      )
    )
  );

// --- СОЗДАНИЕ СЕССИИ ---
  createSession$ = createEffect(() =>
    this.actions$.pipe(ofType(PokerActions.createSession),
      // Вызываем асинхронный метод сервиса для сохранения задачи
      mergeMap(({ session}) => this.apiPokerService.setSession(session).pipe(
          // Если запрос прошёл успешно — возвращаем новое действие createTaskSuccess с готовой задачей
          map((createSession) => PokerActions.createSessionSuccess({ session: createSession })),
          // Если запрос упал — перехватываем ошибку и возвращаем действие createTaskFailure 
          catchError((error) => of(PokerActions.createSessionFailure({ error })))
        )
      )
    )
  );

// --- ИЗМЕНЕНИЕ СЕССИИ ---
  patchSessions$ = createEffect(()=>
    this.actions$.pipe(ofType(PokerActions.patchSession),
       concatMap(({id, changes}) => this.apiPokerService.patchSession( id, changes ).pipe(
        map((patchSessions) => PokerActions.patchSessionSuccess({ session : patchSessions })),
        catchError((error) => of(PokerActions.patchSessionFailure({ error })))
        )
      )
    )
  );

// --- УДАЛЕНИЕ ЗАДАЧИ ---
  deleteTasks$ = createEffect(()=>
    this.actions$.pipe(ofType(PokerActions.deletSession),
      mergeMap(({ id }) => this.apiPokerService.deletSession(id).pipe(
        map(() => PokerActions.deletSessionSuccess({id})),
        catchError((error) => of(PokerActions.deletSessionFailure({error})))
        )
      )
    )
  );

// --- ИЗМЕНЕНИЕ ЗАДАЧИ ---
  patchPoker$ = createEffect(()=>
    this.actions$.pipe(ofType(PokerActions.patchEstimate),
       mergeMap(({ taskId, estimate }) => this.apiTaskService.patchEstimate(taskId, estimate).pipe(
        switchMap(() => [
            PokerActions.patchEstimateSuccess({taskId, estimate}),
            PokerActions.closePokerSession(),
        ]),
        catchError((error) => of(PokerActions.patchEstimateFailure({error})))
        )
      )
    )
  );

// --- УВЕДОМЛЕНИЯ (TOASTS) ОБ УСПЕШНЫХ ОПЕРАЦИЯХ ---
  taskSuccessToast$ = createEffect(()=>
    this.actions$.pipe(ofType(
      PokerActions.patchEstimateSuccess,
      PokerActions.createSessionSuccess,
      PokerActions.patchSessionSuccess,
      PokerActions.deletSessionSuccess,
    ),
    tap((action) =>{
      switch (action.type){
        case PokerActions.patchEstimateSuccess.type:
          this.toastService.showToast('Task successfully estimate');
          break;
        case PokerActions.createSessionSuccess.type:
          this.toastService.showToast('Session successfully create');
          break;
        case PokerActions.patchSessionSuccess.type:
          this.toastService.showToast('Session successfully patch');
          break;
        case PokerActions.deletSessionSuccess.type:
          this.toastService.showToast('Session successfully delet');
          break;
        }
      } )
     ),
     {dispatch: false}
  );

// --- УВЕДОМЛЕНИЯ (TOASTS) ОБ ОШИБКАХ ---
  taskFailureToast$ = createEffect(() =>
    this.actions$.pipe(ofType(
      PokerActions.patchEstimateFailure,
      PokerActions.loadSessionByTaskIdFailure,
      PokerActions.createSessionFailure,
      PokerActions.patchSessionFailure,
      PokerActions.deletSessionFailure,
    ),
    tap(({ error }) => {
      const massage = error?.message || 'An error occurred while working with estimate';
      this.toastService.showToast(massage);
    }
    )),
    {dispatch: false}
  );



  constructor(
    private actions$: Actions, 
    private apiTaskService: ApiTaskService,
    private apiPokerService:ApiPokerService,
    private toastService:ToastService
  ) {}
}