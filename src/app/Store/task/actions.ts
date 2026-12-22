import { createAction, props } from '@ngrx/store';
import { Task , TaskFilter, Status } from '../../Models/task';

// --- ЗАГРУЗКА ВСЕХ ЗАДАЧ ---

// Событие запроса на загрузку всех задач с сервера
export const loadTasks =createAction(
  '[Tasks API] Load Tasks'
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
  '[Tasks API] Create Task', 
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
    '[Tasks API] Load Task By Id',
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
  '[Tasks API] Delet Task', 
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
  '[Tasks API] Put Task', 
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

// --- ИЗМЕНЕНИЕ ЗАДАЧИ ---

// Событие начала изменения задачи (вызывается из компонента при отправке формы)
export const patchTask = createAction(
  '[Tasks API] PATCH Task', 
  props<{ task: Task }>() 
);

// Событие успешного изменения 
export const patchTaskSuccess = createAction(
  '[Tasks API] PATCH Task Success',
  props<{ task: Task }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const patchTaskFailure = createAction(
  '[Tasks API] PATCH Task Failure',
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


