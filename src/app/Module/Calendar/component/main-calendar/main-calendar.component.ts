import { Component, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { Meeting } from '../../../../Models/meeting';
import { User } from '../../../../Models/user';

import { loadUsers } from '../../../../Store/user/action';
import { selectAllUsers, selectCurrentUser } from '../../../../Store/user/selectors'
import { createMeeting, loadMeetings } from '../../../../Store/meeting/action';
import { selectCurrentUserMeetings, loadindSpinerMeetings } from '../../../../Store/meeting/selector';

@Component({
  selector: 'app-main-calendar',
  templateUrl: './main-calendar.component.html',
  styleUrls: ['./main-calendar.component.css']
})
export class MainCalendarComponent implements OnInit{

  //Зависимости (все в едином стиле через inject)
  private store = inject(Store);

  isLoading$: Observable<boolean> = this.store.select(loadindSpinerMeetings);
 
  // Поток митингов текущего пользователя
  userMeetings$: Observable<Meeting[]> = this.store.select(selectCurrentUserMeetings);

  // Поток всех пользователей из сторе
  users$: Observable<User[]> = this.store.select(selectAllUsers);

  //Поток данных текущего вошедшего пользователя (используется как автор встречи)
  currentUser$: Observable<User | null> = this.store.select(selectCurrentUser);

  //При инициализации компонента запрашиваем актуальные списки
  ngOnInit(): void {
    this.store.dispatch(loadMeetings());
    this.store.dispatch(loadUsers());
  }

  //Обработчик события создания новой встречи из дочернего компонента формы.
  onCreateMeeting(newMeeting: Omit<Meeting, 'id'>): void {
    this.store.dispatch(createMeeting({ meeting: newMeeting }));
  }
}
