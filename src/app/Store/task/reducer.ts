import { createReducer, on } from '@ngrx/store';

import { Task , TaskFilter} from '../../Models/task';
import * as TaskActions from './actions';
import * as PokerActions from '../poker/actions';

// Начальные (пустые) значения фильтров при запуске или сбросе
export const initialFilter: TaskFilter = {
  id: null,
  search: '',
  status: '',
  prior: '',
  estimate: null,
  sprint: null,
  assigneeName: '',
  reporterName: ''
};

// Описываем структуру (интерфейс) нашего среза состояния в Store
export interface TasksState {
  tasks: Task[];    
  loading: boolean; 
  error: any;
  filter: TaskFilter;       
}

// Начальное состояние хранилища при старте приложения
export const initialState: TasksState = {
  tasks: [],
  loading: false,
  error: null,
  filter: initialFilter
};

// создаёт новое состояние на основе старого и пришедшего Action
export const tasksReducer = createReducer( initialState,

// --- ЗАГРУЗКА ЗАДАЧИ ---

  // Когда отправлено действие loadTasks: включаем индикатор загрузки и очищаем старые ошибки
  on(TaskActions.loadTasks, (state) => ({ ...state,loading: true,error: null
  })),

  // Когда задача успешно создана: добавляем её в конец массива и выключаем загрузку
  on(TaskActions.loadTasksSuccess, (state, { tasks }) => ({...state,  tasks, loading: false
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(TaskActions.loadTasksFailure, (state, { error }) => ({...state, loading: false, error
  })),


// --- СОЗДАНИЕ ЗАДАЧИ ---

  // Когда отправлено действие createTask: включаем индикатор загрузки и очищаем старые ошибки
  on(TaskActions.createTask, (state) => ({ ...state,loading: true,error: null
  })),

  // Когда задача успешно создана: добавляем её в конец массива и выключаем загрузку
  on(TaskActions.createTaskSuccess, (state, { task }) => ({...state,  tasks: [...state.tasks, task], loading: false
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(TaskActions.createTaskFailure, (state, { error }) => ({...state, loading: false, error
  })),

  // --- ЗАПРОС ЗАДАЧИ ---

  // Когда отправлено действие loadTaskById: включаем индикатор загрузки и очищаем старые ошибки
  on(TaskActions.loadTaskById, (state) => ({ ...state,loading: true,error: null
  })),

  // Когда задача успешно загружена: добавляем её в конец массива и выключаем загрузку
  on(TaskActions.loadTaskByIdSuccess, (state, { task }) =>{
    // Проверяем, есть ли уже такая задача в Store
    const exists = state.tasks.some(t => String(t.id) === String(task.id));
    return {
      ...state,
      // Если есть — обновляем её, если нет — добавляем в массив
      tasks: exists
        ? state.tasks.map(t => (String(t.id) === String(task.id) ? task : t))
        : [...state.tasks, task],
      loading: false
    };}),

    // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
    on(TaskActions.loadTaskByIdFailure, (state, { error }) => ({...state, loading: false, error
  })),

// --- УДАЛЕНИЕ ЗАДАЧИ ---

  // Когда отправлено действие deletTask: включаем индикатор загрузки и очищаем старые ошибки
  on(TaskActions.deletTask, (state) => ({ ...state,loading: true,error: null
  })),

  // Когда задача успешно удалена
  on(TaskActions.deletTaskSuccess, (state, { id }) => ({
    ...state,
    tasks: state.tasks.filter(t => String(t.id) !== String(id)),
    loading: false
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(TaskActions.deletTaskFailure, (state, { error }) => ({...state, loading: false, error
  })),

// --- ПОЛНОЕ ИЗМЕНЕНИЯ ЗАДАЧИ ---

  // Когда отправлено действие putTask: включаем индикатор загрузки и очищаем старые ошибки
  on(TaskActions.putTask, (state) => ({ ...state,loading: true,error: null
  })),

  // Когда задача успешно изменина
  on(TaskActions.putTaskSuccess,  (state, { task }) => ({...state,  
    tasks : state.tasks.map(t =>  String(t.id) === String(task.id)? task : t),
    loading: false 
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(TaskActions.putTaskFailure, (state, { error }) => ({...state, loading: false, error
  })),

// --- ИЗМЕНЕНИЕ ЗАДАЧИ ---

  // Когда отправлено действие patchTask: включаем индикатор загрузки и очищаем старые ошибки
  on(TaskActions.patchTask, (state) => ({ ...state,error: null
  })),

  // Когда задача успешно изменина
  on(TaskActions.patchTaskSuccess,  (state, { task }) => ({...state,  
    tasks : state.tasks.map(t =>  String(t.id) === String(task.id)? task : t),
    loading: false 
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(TaskActions.patchTaskFailure, (state, { error }) => ({...state, loading: false, error
  })),

// --- ПРИМЕНЕНИЕ ФИЛЬТРА ---

  // Действие отправляется из FilterComponent
  on(TaskActions.setTaskFilter, (state, { filter }) => ({ ...state,filter
  })),

  // Действие отправляется при нажатии на кнопку «Сбросить»
  on(TaskActions.resetTaskFilter,  (state) => ({ ...state, filter : initialFilter
  })),

// --- ОБНОВЛЕНИЕ ОЦЕНКИ ИЗ PLANNING POKER ---

  // Когда оценка успешно сохранена на сервере: обновляем поле estimate у нужной задачи
  on(PokerActions.patchEstimateSuccess, (state, { taskId, estimate }) => ({
    ...state,
    tasks: state.tasks.map((t) =>
      String(t.id) === String(taskId) ? { ...t, estimate } : t
    ),
    loading: false
  })),
)



