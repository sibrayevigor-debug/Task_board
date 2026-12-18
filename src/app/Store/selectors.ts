import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TasksState } from './reducer';

// Получаем весь срез состояния 'tasks' 
export const selectTasksState = createFeatureSelector<TasksState>('tasks');

// Получаем массив всех задач
export const selectAllTasks = createSelector(
  selectTasksState,
  (state) => state.tasks
);

// находит конкретную задачу по её ID
export const selectTaskById = (id: string) =>
  createSelector(
    selectAllTasks,
    (tasks) => tasks.find((task) => String(task.id) === String(id))
  );