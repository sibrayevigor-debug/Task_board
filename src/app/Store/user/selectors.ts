import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UserState } from './reducer';

// Получаем весь срез состояния 'user' 
export const selectUsersState = createFeatureSelector<UserState>('user');

// Получаем массив всех задач
export const selectAllUsers = createSelector(
  selectUsersState,
  (state) => state.users
);

export const selectCurrentUser = createSelector(
   selectUsersState,
   (state) => state.currentUser
);

export const loadindSpinerUsers  = createSelector(
    selectUsersState,
    (state) =>state.loading
)
