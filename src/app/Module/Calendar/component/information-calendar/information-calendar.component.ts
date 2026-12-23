import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, switchMap, map, EMPTY} from 'rxjs';

import { Meeting, MeetingRole } from '../../../../Models/meeting';
import { User } from '../../../../Models/user';

import { deletMeeting, putMeeting } from '../../../../Store/meeting/action';
import {selectCurrentUserMeetings } from '../../../../Store/meeting/selector';
import { selectAllUsers, selectCurrentUser } from '../../../../Store/user/selectors';


@Component({
  selector: 'app-information-calendar',
  templateUrl: './information-calendar.component.html',
  styleUrls: ['./information-calendar.component.css']
})
export class InformationCalendarComponent {

  //Зависимости (все в едином стиле через inject)
  private route = inject(ActivatedRoute);
  private store = inject(Store);
  private router = inject(Router);

  // Встреча, открытая в данный момент в режиме редактирования (null — режим просмотра)
  editingMeeting: Meeting | null = null;

  // Поток всех пользователей из сторе
  users$: Observable<User[]> = this.store.select(selectAllUsers);

  //Поток данных текущего вошедшего пользователя
  currentUser$: Observable<User | null> = this.store.select(selectCurrentUser);

  // Получаем дату из параметров маршрута (:date) и фильтруем митинги текущего пользователя за этот день
  meetings$: Observable<Meeting[]> = this.route.paramMap.pipe(switchMap(params => {
    const date = params.get('date');
    if (!date)  return EMPTY;
    return this.store.select(selectCurrentUserMeetings).pipe(
      map(meetings => meetings.filter(m => m.date === date))
    )
  }));


  // Переключает выбранную карточку митинга в режим редактирования
  startEdit(meeting: Meeting): void {
    this.editingMeeting = meeting;
  }

  // Отменяет редактирование и возвращает карточку в режим просмотра
  cancelEdit(): void {
    this.editingMeeting = null;
  }

  //Проверяет, является ли текущий пользователь создателем (reporter) встречи.
  isReporter(meeting: Meeting, currentUser: User | null): boolean {
    if (!currentUser || meeting.reporter == null) {
      return false;
    }
    return String(meeting.reporter) === String(currentUser.id);
  }

  // Проверяет, есть ли текущий пользователь в списке участников (userIds)
  isParticipant(meeting: Meeting, currentUser: User | null): boolean {
    if (!currentUser || !meeting.userIds) {
      return false;
    }
    return meeting.userIds.some(id => String(id) === String(currentUser.id));
  } 

  // Возвращает роль пользователя для отображения в бейдже карточки
  getUserRoleLabel(meeting: Meeting, currentUser: User | null): MeetingRole {
    const creator = this.isReporter(meeting, currentUser);
    const participant = this.isParticipant(meeting, currentUser);

    if (creator && participant) return MeetingRole.Organizer;
    if (creator) return MeetingRole.Creator;
    if (participant) return MeetingRole.Participant;
    return MeetingRole.None;
  }

  //Преобразует массив ID участников в строку с их именами.
  getParticipantNames(userIds: (number | string)[], users: User[] | null): string {

    if (!users?.length) return userIds.join(', ');

    return userIds
      .map(id => {
        const user = users.find(u => String(u.id) === String(id));
        return user ? user.name : `ID: ${id}`;
      })
    .join(', ');
  }

  // Удаляет задачу по id и перенаправляет пользователя на общий список задач
  onDeleteMeeting(id: string | number): void {
    this.store.dispatch(deletMeeting({ id }));
    this.router.navigate(['/calendar']);
  }

  // Отправляет обновлённые данные митинга в Store и закрывает форму редактирования
  onEditMeeting(updatedMeeting: Meeting): void {
    this.store.dispatch(putMeeting({ meeting: updatedMeeting }));
    this.editingMeeting = null;
  }
}
