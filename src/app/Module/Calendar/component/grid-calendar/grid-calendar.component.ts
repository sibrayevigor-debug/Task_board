import { Component , OnInit, OnChanges, Input} from '@angular/core';

import { Meeting } from '../../../../Models/meeting';
import {User} from '../../../../Models/user';

@Component({
  selector: 'app-grid-calendar',
  templateUrl: './grid-calendar.component.html',
  styleUrls: ['./grid-calendar.component.css']
})
export class GridCalendarComponent implements OnInit, OnChanges {

  @Input() meeting:  Meeting[] | null = [];
  @Input() currentUser: User | null = null;


  meetingsByDate: Record<string, Meeting[]> = {};
  currentData = new Date();
  selectData: Date | null = null;
  days: (Date | null)[] = [];
  weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  ngOnInit(): void {
    this.buildCalendare();
  }

  ngOnChanges(): void {
    this.meetingsByDate ={};
    for (const m of this.meeting ?? []){
      (this.meetingsByDate[m.date] ??=[]).push(m);
    }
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

  isReporter(meeting: Meeting): boolean {
    if(!this.currentUser || meeting.reporter == null) return false;
    return String(meeting.reporter) === String(this.currentUser.id)
  }

  isParticipant(meeting: Meeting): boolean {
    if(!this.currentUser || !meeting.userIds) return false;
    return meeting.userIds.some(id => String(id) === String(this.currentUser!.id));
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
