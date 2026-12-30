import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap, tap } from 'rxjs/operators';

import { ToastService } from '../../Serves/toast-service.service/toast-service.service'; 
import { ApiUserService } from '../../Serves/api-service/api-user-service/api-user-service.service';
import * as UserActions from './action';

@Injectable()
export class UsersEffects {

// --- ЗАГРУЗКА ВСЕХ ПОЛЬЗОВАТЕЛЕЙ ---
    loadUsers$ = createEffect(()=>
        this.actions$.pipe(ofType(UserActions.loadUsers),
          switchMap(() => this.apiService.getUser().pipe(
            map((loadUsers) => UserActions.loadUsersSuccess({users:loadUsers})),
            catchError((error)=> of(UserActions.loadUsersFailure({error})))
            )
          )
        )
      );

// --- СОЗДАНИЕ ПОЛЬЗОВАТЕЛЯ ---
  createUsers$ = createEffect(() =>
    this.actions$.pipe(ofType(UserActions.createUsers),
      // Вызываем асинхронный метод сервиса для сохранения задачи
      mergeMap(({ users }) => this.apiService.setUser(users).pipe(
          // Если запрос прошёл успешно — возвращаем новое действие createTaskSuccess с готовой задачей
          map((createUsers) => UserActions.createUsersSuccess({users: createUsers })),
          // Если запрос упал — перехватываем ошибку и возвращаем действие createTaskFailure 
          catchError((error) => of(UserActions.createUsersFailure({ error })))
        )
      )
    )
  );

// --- ПЕРЕНАПРАВЛЕНИЕ ПОЛЬЗОВАТЕЛЯ ---
  redirectAfterLogin$ = createEffect(() =>
    this.actions$.pipe(ofType(UserActions.selectUser, UserActions.createUsers),
      tap(() => this.router.navigate(['/tasks']))
    ),{dispatch :false}
  );

// --- УВЕДОМЛЕНИЯ (TOASTS) ОБ ОШИБКАХ ---
taskFailureToast$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        UserActions.createUsersFailure,
        UserActions.loadUsersFailure
      ),
      tap(({ error }) => {
        const message =
          error?.message ||
          $localize`:@@userGenericErrorToast:An error occurred while working with user`;
        this.toastService.showToast(message);
      })
    ),
  { dispatch: false }
);


  constructor(
    private actions$: Actions, 
    private apiService: ApiUserService,
    private toastService:ToastService,
    private router: Router
  ) {}
}