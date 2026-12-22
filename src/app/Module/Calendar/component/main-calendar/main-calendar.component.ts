import { Component, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { Meeting } from '../../../../Models/meeting';
import { loadMeetings } from '../../../../Store/meeting/action';
import { selectCurrentUserMeetings } from '../../../../Store/meeting/selector';
import { User } from '../../../../Models/user';
import { loadUsers } from '../../../../Store/user/action';
import { selectAllUsers } from '../../../../Store/user/selectors'

@Component({
  selector: 'app-main-calendar',
  templateUrl: './main-calendar.component.html',
  styleUrls: ['./main-calendar.component.css']
})
export class MainCalendarComponent implements OnInit{

  // Поток митингов текущего пользователя
  userMeetings$: Observable<Meeting[]> = this.store.select(selectCurrentUserMeetings);

  // Поток всех пользователей из стора
  users$: Observable<User[]> = this.store.select(selectAllUsers);

  currentData = new Date();
  selectData: Date | null = null;
  days: (Date | null)[] = [];
  weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  constructor(private store: Store) { }

  ngOnInit(): void {
    this.buildCalendare();
    this.store.dispatch(loadMeetings());
    this.store.dispatch(loadUsers());
  }

  buildCalendare() : void{
    this.days = [];
    const year = this.currentData.getFullYear();
    const month = this.currentData.getMonth();

    const firstDayIndex =(new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMouth = new Date(year, month+1, 0).getDate();

    for(let i =0; i < firstDayIndex; i++){
      this.days.push(null);
    }

    for(let day=1; day <= daysInMouth; day++){
      this.days.push(new Date( year, month, day));
    }
  }

  changeMouth(offset: number): void{
    this.currentData = new Date(
      this.currentData.getFullYear(),
      this.currentData.getMonth() + offset,
      1
    );
    this.buildCalendare();
  }

  selectDate(day: Date | null): void{
    if(day){
      this.selectData = day
    }
  }

  isSelect(day:Date | null): boolean{
    if (!day || !this.selectData) return false;
    return day.toDateString() === this.selectData.toDateString();
  }

  isToday(day: Date | null): boolean{
    if(!day) return false;
    return day.toDateString() === new Date().toDateString();
  }

  formatData(data :Date){
    const offset = data.getTimezoneOffset();
    const localDate = new Date(data.getTime() - offset * 60 * 1000);
    return localDate.toISOString().split('T')[0]
  }

  getMeetingsForDay(day: Date| null, meeting : Meeting[] | null){
    if (!day || !meeting) return[]
    const daraStr = this.formatData(day);
    return meeting.filter(m => m.date === daraStr)
  }

  
}
