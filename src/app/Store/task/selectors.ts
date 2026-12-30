import { createFeatureSelector, createSelector } from '@ngrx/store';
import { Status } from '../../Models/task';
import { TasksState } from './reducer';
import { selectCurrentUser } from '../user/selectors';

// Получаем весь срез состояния 'tasks' 
export const selectTasksState = createFeatureSelector<TasksState>('tasks');

// Получаем массив всех задач
export const selectAllTasks = createSelector(
  selectTasksState,
  (state) => state.tasks
);

// находит конкретную задачу по её ID
export const selectTaskById = (id: string) => createSelector(
  selectAllTasks,
  (tasks) => tasks.find((task) => String(task.id) === String(id))
);

// Получаем текущий объект фильтров из состояния
export const selectTaskFilter = createSelector(
  selectTasksState,
  (state) => state.filter
)

// Селектор для получения флага loading
export const loadindSpinerTasks = createSelector(
    selectTasksState,
    (state: TasksState) => state.loading
  )

// Получаем задачи, отфильтрованные по всем активным полям из Store
export const selectFilteredTasks = createSelector(
  selectAllTasks,
  selectTaskFilter,
  (tasks, filters) =>{
    const search = filters.search.trim().toLowerCase();
    const assignee = filters.assigneeName.trim().toLowerCase();
    const reporter = filters.reporterName.trim().toLowerCase();

    return tasks.filter((tasks)=>{

      //Проверка ID
      const matcID = filters.id === null || Number(tasks.id) ===  Number(filters.id);

      //Текстовый поиск по названию, описанию и меткам
      const matcSearch = 
      !search ||
      tasks.name?.toLowerCase().includes(search) ||
      tasks.description?.toLocaleLowerCase().includes(search) ||
      tasks.labels?.toLocaleLowerCase().includes(search);

      //Проверка по статусу
      const matchStatus = !filters.status || tasks.status === filters.status;

      //Проверка по приоритету
      const matchPrior = !filters.prior || tasks.prior === filters.prior;

      //Проверка по оценки
      const matchEstimate =
      filters.estimate === null || Number(tasks.estimate) === Number(filters.estimate);

      //Проверка по спринту
      const matchSprint =
      filters.sprint === null || Number(tasks.sprint) === Number(filters.sprint);

      //Проверка по исполнителю
      const matchAssignee =
      !filters.assigneeName ||
      (Array.isArray(tasks.assignee)
        ? tasks.assignee.some((u) => u.name?.toLowerCase().includes(assignee))
        : (tasks.assignee as any)?.name?.toLowerCase().includes(assignee));


      //Проверка по автору
      const matchReporter =
      !filters.reporterName ||
      (tasks.reporter !== undefined) && tasks.reporter?.name.toLocaleLowerCase().includes(reporter);

      return (
      matcID &&
      matcSearch &&
      matchAssignee &&
      matchEstimate &&
      matchPrior &&
      matchStatus &&
      matchSprint &&
      matchStatus &&
      matchReporter
      )
    })
  }
)

// Получаем задачи, отфильтрованные по CurrentUser
export const selectCurrentUserTasks = createSelector(
  selectFilteredTasks,
  selectCurrentUser,
  (tasks, currentUser) => {
    if (!currentUser) return [];
    return tasks.filter((task) => {
      const isAssignee = Array.isArray(task.assignee)
        ? task.assignee.some(
            (u) => String(u.id) === String(currentUser.id) || u.name === currentUser.name
          )
        : String((task.assignee as any)?.id) === String(currentUser.id) ||
          (task.assignee as any)?.name === currentUser.name;

      const isReporter =
        String(task.reporter?.id) === String(currentUser.id) ||
        task.reporter?.name === currentUser.name;

      return isAssignee || isReporter;
    });
  }
)

// Проверка, является ли текущий пользователь автором (reporter) конкретной задачи
export const  selectIsTaskReporter = (id: string) => createSelector(
  selectCurrentUser,
  selectTaskById(id),
  (currentUser, task) => {
    if(!currentUser || !task) return false
    return String(task.reporter?.id) === String(currentUser.id) 
  }
)

// Проверка, является ли текущий пользователь исполнителем (assignee) конкретной задачи
export const selectIsTaskAssignee = (id: string) => createSelector(
  selectCurrentUser,
  selectTaskById(id),
  (currentUser, task) => {
    if (!currentUser || !task || !task.assignee) return false;
    return Array.isArray(task.assignee)
    ? task.assignee.some(
    (u) => String(u.id) === String(currentUser.id) || u.name === currentUser.name)
    : String((task.assignee as any)?.id) === String(currentUser.id) ||
    (task.assignee as any)?.name === currentUser.name;
  }
)

// Общий селектор прав на управление/оценку задачи (автор ИЛИ исполнитель)
export const selectCanManageTask = (id: string) => createSelector(
  selectIsTaskReporter(id),
  selectIsTaskAssignee(id),
  (isReporter, isAssignee) =>
    isReporter || isAssignee
)

/// Возвращает количество уникальных участников задачи (исполнители + автор)
export const selectTaskParticipantsCount = (id: string) => createSelector(
  selectTaskById(id), 
  (task) => {
    if (!task) return 0;

    // Собираем уникальные ID через Set, чтобы не считать дважды, если автор = исполнитель
    const participantIds = new Set<string>();

    if (task.reporter?.id != null) {
      participantIds.add(String(task.reporter.id));
    }

    if (Array.isArray(task.assignee)) {
      task.assignee.forEach((u) => {
        if (u?.id != null) participantIds.add(String(u.id));
      });
    } else if ((task.assignee as any)?.id != null) {
      participantIds.add(String((task.assignee as any).id));
    }

    return participantIds.size;}
);

// находит конкретную задачу по её состаянию(InProgress)
export const selectInProgressTasks = createSelector(
  selectCurrentUserTasks,
  (tasks) => tasks.filter((task) => task.status === Status.InProgress)
);

// находит конкретную задачу по её состаянию(Completed)
export const selectCompletedTasks = createSelector(
  selectCurrentUserTasks,
  (tasks) => tasks.filter((task) => task.status === Status.Completed)
);

