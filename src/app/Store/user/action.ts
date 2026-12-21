import { createAction, props } from '@ngrx/store';

import { User } from '../../Models/user';

// --- ЗАГРУЗКА ВСЕХ ПОЛЬЗОВАТЕЛЬ ---

// Событие запроса на загрузку всех пользователей с сервера
export const loadUsers =createAction(
  '[Users API] Load User'
)

// Событие успешной загрузки списка задач
export const loadUsersSuccess = createAction(
  '[Users API] Load User Success',
  props<{ users: User[] }>() 
)

// Событие ошибки при загрузке списка
export const loadUsersFailure= createAction(
  '[Users API] Load User Failure',
  props<{ error: any }>() 
)

// --- СОЗДАНИЕ ПОЛЬЗОВАТЕЛЯ ---

// Событие начала создания пользователя (вызывается из компонента при отправке формы)
export const createUsers = createAction(
  '[Users API] Create User', 
  props<{ users: Omit<User, 'id'> }>() 
);

// Событие успешного ответа от сервера 
export const createUsersSuccess = createAction(
  '[Users API] Create User Success',
  props<{ users: User }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const createUsersFailure = createAction(
  '[Users API] Create User Failure',
  props<{ error: any }>() 
);

// --- АВТОРИЗАЦИЯ (ВЫБОР И ВЫХОД) ---

// Выбор существующего пользователя на экране входа
export const selectUser = createAction(
  '[User Page] Select User',
  props<{ id: string | number }>() 
)

// Выход из текущего профиля
export const logoutUser = createAction(
   '[User Page] Logout User'
)