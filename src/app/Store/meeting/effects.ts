import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap, tap } from 'rxjs/operators';

import { ToastService } from '../../Serves/toast-service.service/toast-service.service'; 
import { ApiMeetingService } from '../../Serves/api-service/api-meeting-service/api-meeting-service.service';
import * as MeetingActions from './action';

@Injectable()
export class MeetingEffects {

// --- ЗАГРУЗКА ВСЕХ СОБЫТИЙ ---
  loadMeeting$ = createEffect(()=>
    this.actions$ .pipe(ofType(MeetingActions.loadMeetings),
      switchMap(() => this.apiService.getMeeting().pipe(
        map((loadMeeting) => MeetingActions.loadMeetingSuccess({ meetings :loadMeeting})),
        catchError((error)=> of(MeetingActions.loadMeetingFailures({error})))
        )
      )
    )
  );

 // --- ЗАПРОС СОБЫТИЯ ---
  loadMeetingByData$ = createEffect(() =>
    this.actions$.pipe(ofType(MeetingActions.loadMeetingByData),
      // switchMap отменит предыдущий запрос, если пользователь быстро кликает по разным задачам
      switchMap(({date}) => this.apiService.getMeetingByData(date).pipe(
          map(( loadMeetingByData) => MeetingActions.loadMeetingByDataSuccess({ meetings:  loadMeetingByData })),
          catchError((error) => of(MeetingActions.loadMeetingByDataFailure({ error })))
        )
      )
    )
  );

// --- СОЗДАНИЕ СОБЫТИЯ ---
  createMeeting$ = createEffect(() =>
    this.actions$.pipe(ofType(MeetingActions.createMeeting),
      mergeMap(({ meeting }) => this.apiService.setMeeting(meeting).pipe(
          map((createMeeting) => MeetingActions.createMeetingSuccess({ meeting: createMeeting })),
          catchError((error) => of(MeetingActions.createMeetingFailure({ error })))
        )
      )
    )
  );

// --- УДАЛЕНИЕ СОБЫТИЯ ---
  deleteMeeting$ = createEffect(()=>
    this.actions$.pipe(ofType(MeetingActions.deletMeeting),
      mergeMap(({ id }) => this.apiService.deletMeeting(id).pipe(
        map(() => MeetingActions.deletMeetingSuccess({id})),
        catchError((error) => of(MeetingActions.deletMeetingFailure({error})))
        )
      )
    )
  );

// --- ПОЛНОЕ ИЗМЕНЕНИЕ ЗАДАЧИ ---
  putMeeting$ = createEffect(()=>
    this.actions$.pipe(ofType(MeetingActions.putMeeting),
      mergeMap(({meeting }) => this.apiService.putMeeting(meeting).pipe(
        map((putMeeting) => MeetingActions.putMeetingSuccess({meeting:putMeeting})),
        catchError((error) => of(MeetingActions.putMeetingFailure({error})))
        )
      )
    )
  );

// --- УВЕДОМЛЕНИЯ (TOASTS) ОБ УСПЕШНЫХ ОПЕРАЦИЯХ ---
taskSuccessToast$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        MeetingActions.createMeetingSuccess,
        MeetingActions.deletMeetingSuccess,
        MeetingActions.putMeetingSuccess
      ),
      tap((action) => {
        switch (action.type) {
          case MeetingActions.createMeetingSuccess.type:
            this.toastService.showToast(
              $localize`:@@meetingCreatedSuccessToast:Meeting successfully created`
            );
            break;
          case MeetingActions.deletMeetingSuccess.type:
            this.toastService.showToast(
              $localize`:@@meetingDeletedSuccessToast:Meeting successfully deleted`
            );
            break;
          case MeetingActions.putMeetingSuccess.type:
            this.toastService.showToast(
              $localize`:@@meetingUpdatedSuccessToast:Meeting successfully updated`
            );
            break;
        }
      })
    ),
  { dispatch: false }
);

// --- УВЕДОМЛЕНИЯ (TOASTS) ОБ ОШИБКАХ ---
taskFailureToast$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        MeetingActions.loadMeetingFailures,
        MeetingActions.loadMeetingByDataFailure,
        MeetingActions.createMeetingFailure,
        MeetingActions.deletMeetingFailure,
        MeetingActions.putMeetingFailure
      ),
      tap(({ error }) => {
        const message =
          error?.message ||
          $localize`:@@meetingGenericErrorToast:An error occurred while working with meeting`;
        this.toastService.showToast(message);
      })
    ),
  { dispatch: false }
);

  constructor(
    private actions$: Actions, 
    private apiService: ApiMeetingService,
    private toastService:ToastService
  ) {}
}