import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, mergeMap, switchMap, tap} from 'rxjs/operators';

import { ToastService } from '../../Serves/toast-service.service/toast-service.service'; 
import { ApiTaskService } from '../../Serves/api-service/api-task-service/api-task-service.service';
import * as PokerActions from './actions';

@Injectable()
export class PokersEffects {

// --- ИЗМЕНЕНИЕ ЗАДАЧИ ---
  patchPoker$ = createEffect(()=>
    this.actions$.pipe(ofType(PokerActions.patchEstimate),
       mergeMap(({ taskId, estimate }) => this.apiService.patchEstimate(taskId, estimate).pipe(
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
    ),
    tap((action) =>{
      switch (action.type){
        case PokerActions.patchEstimateSuccess.type:
          this.toastService.showToast('Task successfully estimate');
          break;
        }
      } )
     ),
     {dispatch: false}
  );

// --- УВЕДОМЛЕНИЯ (TOASTS) ОБ ОШИБКАХ ---
  taskFailureToast$ = createEffect(() =>
    this.actions$.pipe(ofType(
      PokerActions.patchEstimateFailure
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
    private apiService: ApiTaskService,
    private toastService:ToastService
  ) {}
}