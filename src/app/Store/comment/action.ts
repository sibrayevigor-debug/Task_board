import { createAction, props } from '@ngrx/store';
import { Comment } from '../../Models/comment';

// --- ЗАПРОС СОБЫТИЙ ---

// Событие запроса конкретных коминтариев по taskId
export const loadCommentTaskId = createAction(
    '[Comment API] Load Comment By TaskId',
    props<{taskId: string | number }>()
)

// Событие успешного ответа от сервера 
export const loadCommentTaskIdSuccess = createAction(
    '[Comment API] Load Comment By TaskId Success',
    props<{ comments: Comment[] }>()
)

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const loadCommentTaskIdFailure = createAction(
  '[Comment API] Load Comment By TaskId Failure',
  props<{ error: any }>() 
);

// --- СОЗДАНИЕ КОМИНТАРИЯ ---

// Событие начала создания коминтария (вызывается из компонента при отправке формы)
export const createComment = createAction(
  '[Comment API] Create Comment', 
  props<{ comment: Omit< Comment, 'id'> }>() 
);

// Событие успешного ответа от сервера 
export const createCommentSuccess = createAction(
  '[Comment API] Create Comment Success',
  props<{ comment: Comment }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const createCommentFailure = createAction(
  '[Comment API] Create Comment Failure',
  props<{ error: any }>() 
);

// --- УДАЛЕНИЕ КОМИНТАРИЯ ---

// Событие начала удаления коминтария (вызывается из компонента при отправке формы)
export const deletComment = createAction(
  '[Comment API] Delet Comment', 
  props<{id: string | number}>() 
);

// Событие успешного удаления 
export const deletCommentSuccess = createAction(
  '[Comment API] Delet Comment Success',
  props<{ id: string | number }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const deletCommentFailure = createAction(
  '[Comment API] Delet Comment Failure',
  props<{ error: any }>() 
);

// --- ИЗМЕНЕНИЕ ЗАДАЧИ ---

// Событие начала изменения события (вызывается из компонента при отправке формы)
export const patchComment = createAction(
  '[Comment API] Patch Comment', 
  props<{ comment: Comment }>() 
);

// Событие успешного изменения 
export const patchCommentSuccess = createAction(
  '[Comment API] Patch Comment Success',
  props<{ comment: Comment }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const patchCommentFailure = createAction(
  '[Comment API] Patch Comment Failure',
  props<{ error: any }>() 
);