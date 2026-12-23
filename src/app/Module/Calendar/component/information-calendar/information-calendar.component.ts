import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, switchMap, map, EMPTY} from 'rxjs';

import { Meeting } from '../../../../Models/meeting';
import { User } from '../../../../Models/user';
import {selectCurrentUserMeetings } from '../../../../Store/meeting/selector';
import { selectAllUsers, selectCurrentUser } from '../../../../Store/user/selectors';

@Component({
  selector: 'app-information-calendar',
  templateUrl: './information-calendar.component.html',
  styleUrls: ['./information-calendar.component.css']
})
export class InformationCalendarComponent implements OnInit{

  private route = inject(ActivatedRoute);

  // Поток всех пользователей из сторе
  users$: Observable<User[]> = this.store.select(selectAllUsers);

  //Поток данных текущего вошедшего пользователя
  currentUser$: Observable<User | null> = this.store.select(selectCurrentUser);

  // Получаем дату из параметров маршрута (:date) и фильтруем митинги текущего пользователя за этот день
  meeting$: Observable<Meeting[]> = this.route.paramMap.pipe(switchMap(params => {
    const date = params.get('date');
    if (!date)  return EMPTY;
    return this.store.select(selectCurrentUserMeetings).pipe(
      map(meetings => meetings.filter(m => m.date === date))
    )
  }));

  constructor(
    private store: Store
  ){}


  ngOnInit(): void {}

  //Проверяет, является ли текущий пользователь создателем (reporter) встречи.
  isReporter(meeting: Meeting, currentUser: User | null): boolean {
    if (!currentUser || meeting.reporter == null) {
      return false;
    }
    return String(meeting.reporter) === String(currentUser.id);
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
}
