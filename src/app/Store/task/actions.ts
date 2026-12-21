import { createAction, props } from '@ngrx/store';
import { Task , TaskFilter } from '../../Models/task';

// --- ЗАГРУЗКА ВСЕХ ЗАДАЧ ---

// Событие запроса на загрузку всех задач с сервера
export const loadTasks =createAction(
  '[Backlog Page] Load Tasks'
)

// Событие успешной загрузки списка задач
export const loadTasksSuccess = createAction(
  '[Tasks API] Load Tasks Success',
  props<{ tasks: Task[] }>() 
)

// Событие ошибки при загрузке списка
export const loadTasksFailure= createAction(
  '[Tasks API] Load Tasks Failure',
  props<{ error: any }>() 
)

// --- СОЗДАНИЕ ЗАДАЧИ ---

// Событие начала создания задачи (вызывается из компонента при отправке формы)
export const createTask = createAction(
  '[Backlog Page] Create Task', 
  props<{ task: Omit<Task, 'id'> }>() 
);

// Событие успешного ответа от сервера 
export const createTaskSuccess = createAction(
  '[Tasks API] Create Task Success',
  props<{ task: Task }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const createTaskFailure = createAction(
  '[Tasks API] Create Task Failure',
  props<{ error: any }>() 
);

// --- ЗАПРОС ЗАДАЧИ ---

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
  props<{ error: any }>() 
);


// --- УДАЛЕНИЕ ЗАДАЧИ ---

// Событие начала удаления задачи (вызывается из компонента при отправке формы)
export const deletTask = createAction(
  '[Backlog Page] Delet Task', 
  props<{id: string | number}>() 
);

// Событие успешного удаления 
export const deletTaskSuccess = createAction(
  '[Tasks API] Delet Task Success',
  props<{ id: string | number }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const deletTaskFailure = createAction(
  '[Tasks API] Delet Task Failure',
  props<{ error: any }>() 
);

// --- ПОЛНОЕ ИЗМЕНЕНИЕ ЗАДАЧИ ---

// Событие начала изменения задачи (вызывается из компонента при отправке формы)
export const putTask = createAction(
  '[Backlog Page] Put Task', 
  props<{ task: Task}>() 
);

// Событие успешного изменения 
export const putTaskSuccess = createAction(
  '[Tasks API] Put Task Success',
  props<{ task: Task }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const putTaskFailure = createAction(
  '[Tasks API] Put Task Failure',
  props<{ error: any }>() 
);

// --- ПРИМЕНЕНИЕ ФИЛЬТРА ---

// Действие отправляется из FilterComponent
export const setTaskFilter = createAction(
  '[Filter Component]  Set Task Filter', 
  props<{ filter: TaskFilter}>() 
);

// Действие отправляется при нажатии на кнопку «Сбросить»
export const resetTaskFilter = createAction(
  '[Filter Component]  Reser Task Filter',
);

