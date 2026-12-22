import { createAction, props } from '@ngrx/store';
import { Meeting } from '../../Models/meeting';

// --- ЗАГРУЗКА ВСЕХ СОБЫТИЙ ---

// Событие запроса на загрузку всех событий с сервера
export const loadMeetings =createAction(
  '[Meeting API] Load Meeting'
)

// Событие успешной загрузки списка задач
export const loadMeetingSuccess = createAction(
  '[Meeting API] Load Meeting Success',
  props<{ meetings: Meeting[] }>() 
)

// Событие ошибки при загрузке списка
export const loadMeetingFailures= createAction(
  '[Meeting API] Load Meeting Failure',
  props<{ error: any }>() 
)

// --- ЗАПРОС СОБЫТИЯ ---

// Событие запроса конкретного события по date
export const loadMeetingByData = createAction(
    '[Meeting API] Load Meeting By Data',
    props<{date: string }>()
)

// Событие успешного ответа от сервера 
export const loadMeetingByDataSuccess = createAction(
    '[Meeting API] Load Meeting By Data Success',
    props<{ meetings: Meeting[] }>()
)

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const loadMeetingByDataFailure = createAction(
  '[Meeting API] Load Meeting By Data Failure',
  props<{ error: any }>() 
);

// --- СОЗДАНИЕ СОБЫТИЯ ---

// Событие начала создания события (вызывается из компонента при отправке формы)
export const createMeeting = createAction(
  '[Meeting API] Create Meeting', 
  props<{ meeting: Omit<Meeting, 'id'> }>() 
);

// Событие успешного ответа от сервера 
export const createMeetingSuccess = createAction(
  '[Meeting API] Create Meeting Success',
  props<{ meeting: Meeting }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const createMeetingFailure = createAction(
  '[Meeting API] Create Meeting Failure',
  props<{ error: any }>() 
);

// --- УДАЛЕНИЕ СОБЫТИЯ ---

// Событие начала удаления события (вызывается из компонента при отправке формы)
export const deletMeeting = createAction(
  '[Meeting API] Delet Meeting', 
  props<{id: string | number}>() 
);

// Событие успешного удаления 
export const deletMeetingSuccess = createAction(
  '[Meeting API] Delet Meeting Success',
  props<{ id: string | number }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const deletMeetingFailure = createAction(
  '[Meeting API] Delet Meeting Failure',
  props<{ error: any }>() 
);

// --- ПОЛНОЕ ИЗМЕНЕНИЕ ЗАДАЧИ ---

// Событие начала изменения задачи (вызывается из компонента при отправке формы)
export const putMeeting = createAction(
  '[Meeting API] Put Meeting', 
  props<{ meeting: Meeting}>() 
);

// Событие успешного изменения 
export const putMeetingSuccess = createAction(
  '[Meeting API] Put Meeting Success',
  props<{ meeting: Meeting }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const putMeetingFailure = createAction(
  '[Meeting API] Put Meeting Failure',
  props<{ error: any }>() 
);