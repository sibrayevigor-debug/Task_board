import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CommentState } from './reducer';

// Получаем весь срез состояния 'comments' 
export const selectCommentsState = createFeatureSelector<CommentState>('comments');

// Получаем массив всех коминтариев
export const selectAllComments = createSelector(
  selectCommentsState,
  (state) => state.comments
);

// Получаем статус загрузки (для отображения спиннера)
export const loadindSpinerComments = createSelector(
  selectCommentsState,
  (state) => state.loading
)

// находит конкретные коминтарий по её taskId
export const selectCommentsByTaskId = (taskId: string | number) => createSelector(
  selectAllComments,
  (comments) => comments.filter((comment) => String(comment.taskId) === String(taskId))
);
