import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap, tap} from 'rxjs/operators';

import { ToastService } from '../../Serves/toast-service.service/toast-service.service'; 
import { ApiCommentService } from '../../Serves/api-service/api-comment-service/api-comment-service.service';
import * as CommentActions from './action';

@Injectable()
export class CommentEffects {
 
// --- ЗАПРОС КОМИНТАРИЕВ ---
  loadCommentTaskId$ = createEffect(() =>
    this.actions$.pipe(ofType(CommentActions.loadCommentTaskId),
      // switchMap отменит предыдущий запрос, если пользователь быстро кликает по разным задачам
      switchMap(({taskId}) => this.apiService.getCommentByTaskId(taskId).pipe(
          map(( loadCommentTaskId) => CommentActions.loadCommentTaskIdSuccess({ comments:  loadCommentTaskId })),
          catchError((error) => of(CommentActions.loadCommentTaskIdFailure({ error })))
        )
      )
    )
  );

// --- СОЗДАНИЕ КОМИНТАРИЯ ---
  createComment$ = createEffect(() =>
    this.actions$.pipe(ofType(CommentActions.createComment),
      mergeMap(({ comment }) => this.apiService.setComment(comment).pipe(
          map((createComment) => CommentActions.createCommentSuccess({ comment: createComment })),
          catchError((error) => of(CommentActions.createCommentFailure({ error })))
        )
      )
    )
  );

// --- УДАЛЕНИЕ КОМИНТАРИЯ ---
  deleteComment$ = createEffect(()=>
    this.actions$.pipe(ofType(CommentActions.deletComment),
      mergeMap(({ id }) => this.apiService.deletComment(id).pipe(
        map(() => CommentActions.deletCommentSuccess({id})),
        catchError((error) => of(CommentActions.deletCommentFailure({error})))
        )
      )
    )
  );

// --- ИЗМЕНЕНИЕ ЗАДАЧИ ---
  patchComment$ = createEffect(()=>
    this.actions$.pipe(ofType(CommentActions.patchComment),
       mergeMap(({comment}) => this.apiService.patchComment(comment.id, comment.message).pipe(
        map(() => CommentActions.patchCommentSuccess({comment})),
        catchError((error) => of(CommentActions.patchCommentFailure({error})))
        )
      )
    )
  );

// --- УВЕДОМЛЕНИЯ (TOASTS) ОБ УСПЕШНЫХ ОПЕРАЦИЯХ ---
commentSuccessToast$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        CommentActions.createCommentSuccess,
        CommentActions.deletCommentSuccess,
        CommentActions.patchCommentSuccess
      ),
      tap((action) => {
        switch (action.type) {
          case CommentActions.createCommentSuccess.type:
            this.toastService.showToast(
              $localize`:@@commentCreatedSuccessToast:Comment successfully created`
            );
            break;
          case CommentActions.deletCommentSuccess.type:
            this.toastService.showToast(
              $localize`:@@commentDeletedSuccessToast:Comment successfully deleted`
            );
            break;
          case CommentActions.patchCommentSuccess.type:
            this.toastService.showToast(
              $localize`:@@commentUpdatedSuccessToast:Comment successfully patched`
            );
            break;
        }
      })
    ),
  { dispatch: false }
);

// --- УВЕДОМЛЕНИЯ (TOASTS) ОБ ОШИБКАХ ---
commentFailureToast$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(
        CommentActions.loadCommentTaskIdFailure,
        CommentActions.createCommentFailure,
        CommentActions.deletCommentFailure,
        CommentActions.patchCommentFailure
      ),
      tap(({ error }) => {
        const message =
          error?.message ||
          $localize`:@@commentGenericErrorToast:An error occurred while working with comments`;
        this.toastService.showToast(message);
      })
    ),
  { dispatch: false }
);


    constructor(
      private actions$: Actions, 
      private apiService: ApiCommentService,
      private toastService:ToastService
    ) {}
}