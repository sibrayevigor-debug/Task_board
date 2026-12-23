import { createFeatureSelector, createSelector } from '@ngrx/store';
import { MeetingState } from './reducer';
import { selectCurrentUser } from '../user/selectors';

// Получаем весь срез состояния 'meetings' 
export const selectMeetingsState = createFeatureSelector<MeetingState>('meetings');

// Получаем массив всех задач
export const selectAllMeetings = createSelector(
  selectMeetingsState,
  (state) => state.meetings
);

// Получаем статус загрузки (для отображения спиннера)
export const loadindSpinerMeetings = createSelector(
      selectMeetingsState,
      (state) => state.loading
  )

// Митинги только для текущего авторизованного пользователя
export const selectCurrentUserMeetings = createSelector(
    selectAllMeetings,
    selectCurrentUser,
    (meetings, currentUser) => {
      if (!currentUser) return [];
      return meetings.filter((meeting) => 
        meeting.userIds.some(id => String(id) === String(currentUser.id)) ||
        String(meeting.reporter) === String(currentUser.id)
      );
    }
  );