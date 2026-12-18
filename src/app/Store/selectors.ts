import { createFeatureSelector, createSelector } from '@ngrx/store';
import { Status } from '../Models/task';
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

// находит конкретную задачу по её состаянию(InProgress)
export const selectInProgressTasks = createSelector(
    selectAllTasks,
    (tasks) => tasks.filter((task) => task.status === Status.InProgress)
  );

// находит конкретную задачу по её состаянию(Completed)
export const selectCompletedTasks = createSelector(
    selectAllTasks,
    (tasks) => tasks.filter((task) => task.status === Status.Completed)
  );