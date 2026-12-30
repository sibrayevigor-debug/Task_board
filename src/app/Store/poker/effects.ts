import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { Store } from '@ngrx/store';
import { catchError, mergeMap, map, concatMap, switchMap, tap, withLatestFrom, filter, exhaustMap, take } from 'rxjs/operators';

import { ToastService } from '../../Serves/toast-service.service/toast-service.service';
import { ApiTaskService } from '../../Serves/api-service/api-task-service/api-task-service.service';
import { ApiPokerService } from '../../Serves/api-service/api-poker-service/api-poker-service.service';
import { selectCurrentUser } from '../user/selectors';
import { selectCurrentSession } from './selectors';
import { selectIsTaskReporter } from '../task/selectors';
import * as PokerActions from './actions';

@Injectable()
export class PokersEffects {

private creatingForTaskId: string | number | null = null;

// --- ЗАПРОС СЕССИИ ---
loadSessionByTaskId$ = createEffect(() =>
  this.actions$.pipe(
    ofType(PokerActions.loadSessionByTaskId),
    exhaustMap(({ taskId }) =>
      this.apiPokerService.getSessionByTaskId(taskId).pipe(
        map((session) => PokerActions.loadSessionByTaskIdSuccess({ taskId, session })),
        catchError((error) => of(PokerActions.loadSessionByTaskIdFailure({ error })))
      )
    )
  )
);

// --- СОЗДАНИЕ СЕССИИ ---
createSession$ = createEffect(() =>
  this.actions$.pipe(
    ofType(PokerActions.createSession),
    exhaustMap(({ session }) =>
      this.apiPokerService.setSession(session).pipe(
        map((createSession) => PokerActions.createSessionSuccess({ session: createSession })),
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


// --- ПРОВЕРКА АВТОРА ДЛЯ СОЗДАНИЯ СЕССИИ / ДОБАВЛЕНИЯ УЧАСТНИКА ---
ensureSessionExists$ = createEffect(() =>
  this.actions$.pipe(
    ofType(PokerActions.loadSessionByTaskIdSuccess),
    withLatestFrom(
      this.store.select(selectCurrentUser),
      this.store.select(selectCurrentSession)
    ),
    switchMap(([{ taskId, session }, user, currentSession]) => {
      if (!user) return [];

      // 1. Если сессии на сервере ещё нет — проверяем, является ли пользователь автором задачи
      if (!session) {
        return this.store.select(selectIsTaskReporter(String(taskId))).pipe(
          take(1),
          map((isReporter) => {
            // Если пользователь НЕ автор задачи — сессию не создаём
            if (!isReporter) {
              return null;
            }

            // Защита от дублирования запроса для той же задачи
            if (
              String(this.creatingForTaskId) === String(taskId) ||
              String(currentSession?.taskId) === String(taskId)
            ) {
              return null;
            }

            this.creatingForTaskId = taskId;

            return PokerActions.createSession({
              session: {
                taskId,
                status: 'voted',
                finalEstimate: null,
                voted: [{ userId: user.id, value: null, hasVoted: false }]
              }
            });
          }),
          filter((action): action is ReturnType<typeof PokerActions.createSession> => action !== null)
        );
      }

      this.creatingForTaskId = null;

      // 2. Если сессия уже создана автором, а текущий пользователь (например, исполнитель) зашёл позже — добавляем его в список
      const exists = session.voted.some((v) => String(v.userId) === String(user.id));

      if (!exists && session.id !== null) {
        return [
          PokerActions.patchSession({
            id: session.id,
            changes: {
              voted: [...session.voted, { userId: user.id, value: null, hasVoted: false }]
            }
          })
        ];
      }

      return [];
    })
  )
);

// --- СИНХРОНИЗАЦИЯ ГОЛОСОВ, ВСКРЫТИЯ И СБРОСА С СЕРВЕРОМ ---
syncSessionToServer$ = createEffect(() =>
  this.actions$.pipe(ofType(
    PokerActions.castVote,
    PokerActions.finishVoting,
    PokerActions.revealCards,
    PokerActions.resetVoting
  ),
  withLatestFrom(this.store.select(selectCurrentSession)),
  filter(([,session]) => !!session && session.id !==null),
  map(([,session])=> 
    PokerActions.patchSession({
      id: session!.id!,
      changes:{
        status: session!.status,
        voted: session!.voted,
        finalEstimate: session!.finalEstimate
      }
    })
  )
  )
);

// --- СБРОС БЛОКИРОВКИ ПРИ ЗАКРЫТИИ СЕССИИ ---
resetCreationLock$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(PokerActions.closePokerSession),
      tap(() => {
        this.creatingForTaskId = null;
      })
    ),
  { dispatch: false }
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
    private toastService:ToastService,
    private store: Store
  ) {}
}