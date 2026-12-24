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
// Загрузка списка пользователей при открытии экрана входа
    loadUsers$ = createEffect(()=>
        this.actions$.pipe(ofType(UserActions.loadUsers),
          switchMap(() => this.apiService.getUser().pipe(
            map((loadUsers) => UserActions.loadUsersSuccess({users:loadUsers})),
            catchError((error)=> of(UserActions.loadUsersFailure({error})))
            )
          )
        )
      );

// Создание нового пользователя на сервере (json-server)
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

  // Редирект на основной экран (/tasks) после выбора существующего или создания нового юзера
  redirectAfterLogin$ = createEffect(() =>
    this.actions$.pipe(ofType(UserActions.selectUser, UserActions.createUsers),
      tap(() => this.router.navigate(['/tasks']))
    ),{dispatch :false}
  );

  // Сообщение при неудачи
  taskFailureToast$ = createEffect(() =>
      this.actions$.pipe(ofType(
        UserActions.createUsersFailure,
        UserActions.loadUsersFailure
        ),
      tap(({ error }) => {
        const massage = error?.message || 'Произошла ошибка при работе с пользователями';
        this.toastService.showToast(massage);
      }
      )),
      {dispatch: false}
    );



    constructor(
      private actions$: Actions, 
      private apiService: ApiUserService,
      private toastService:ToastService,
      private router: Router
    ) {}
}