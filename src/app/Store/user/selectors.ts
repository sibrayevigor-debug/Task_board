import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UserState } from './reducer';

// Получаем весь срез состояния 'user' 
export const selectUsersState = createFeatureSelector<UserState>('user');

// Получаем массив всех задач
export const selectAllUsers = createSelector(
  selectUsersState,
  (state) => state.users
);

// Получаем текущего (выбранного) пользователя
export const selectCurrentUser = createSelector(
   selectUsersState,
   (state) => state.currentUser
);

// Получаем статус загрузки (для отображения спиннера)
export const loadindSpinerUsers  = createSelector(
    selectUsersState,
    (state) =>state.loading
)
