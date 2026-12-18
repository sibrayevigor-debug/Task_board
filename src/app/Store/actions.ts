import { createAction, props } from '@ngrx/store';
import { Task } from '../Models/task';

// Событие начала создания задачи (вызывается из компонента при отправке формы)
export const createTask = createAction(
  '[Backlog Page] Create Task', // Уникальный тип события: [Источник] Описание
  props<{ task: Omit<Task, 'id'> }>() // Полезная нагрузка (payload): данные новой задачи без id
);

// Событие успешного ответа от сервера 
export const createTaskSuccess = createAction(
  '[Tasks API] Create Task Success',
  props<{ task: Task }>() // Сервер вернул уже готовую задачу с присвоенным id
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const createTaskFailure = createAction(
  '[Tasks API] Create Task Failure',
  props<{ error: any }>() // Передаём объект ошибки в Store
);

// Событие запроса конкретной задачи по ID
export const loadTaskById = createAction(
    '[Backlog Info Page] Load Task By Id',
    props<{id: string | number}>()
)

// Событие успешного ответа от сервера 
export const loadTaskByIdSuccess = createAction(
    '[Tasks API] Load Task By Id Task Success',
    props<{ task: Task }>()
)

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const loadTaskByIdFailure = createAction(
  '[Tasks API] Load Task By Id Task Failure',
  props<{ error: any }>() // Передаём объект ошибки в Store
);