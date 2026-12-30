import { Component, OnInit, OnChanges, SimpleChanges, Input } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeRu from '@angular/common/locales/ru';

import { Meeting } from '../../../../Models/meeting';
import {User} from '../../../../Models/user';

registerLocaleData(localeRu);
// Вспомогательный интерфейс для ячейки дня (хранит сам объект даты и готовую строку YYYY-MM-DD)
export interface CalendarDay {
  date: Date;
  dateStr: string;
}

@Component({
  selector: 'app-grid-calendar',
  templateUrl: './grid-calendar.component.html',
  styleUrls: ['./grid-calendar.component.css']
})
export class GridCalendarComponent implements OnInit, OnChanges {

  // Cобытия, переданная от родительского компонента
  @Input() meeting:  Meeting[] | null = [];

  //Текущий авторизованный пользователь 
  @Input() currentUser: User | null = null;


  // Словарь встреч, сгруппированных по дате
  meetingsByDate: Record<string, Meeting[]> = {};
  // Текущий отображаемый месяц и год
  currentData = new Date();
  // Выбранная пользователем дата
  selectData: Date | null = null;
  // Массив ячеек сетки календаря 
  days: (CalendarDay | null)[] = [];
  // Заголовки дней недели
  weekDays: string[] = [
  $localize`:@@calendarWeekdayMon:Mon`,
  $localize`:@@calendarWeekdayTue:Tue`,
  $localize`:@@calendarWeekdayWed:Wed`,
  $localize`:@@calendarWeekdayThu:Thu`,
  $localize`:@@calendarWeekdayFri:Fri`,
  $localize`:@@calendarWeekdaySat:Sat`,
  $localize`:@@calendarWeekdaySun:Sun`,
];

  // При инициализации компонента строим сетку для текущего месяца
  ngOnInit(): void {
    this.buildCalendare();
  }

  // Перегруппировываем словарь встреч при изменении входного списка meeting
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['meeting']) {
      this.meetingsByDate = {};
      for (const m of this.meeting ?? []){
        (this.meetingsByDate[m.date] ??=[]).push(m)
      }
    }
  }

  // Генерирует массив ячеек сетки для текущего выбранного месяца
  buildCalendare() : void{
    this.days = [];
    const year = this.currentData.getFullYear();
    const month = this.currentData.getMonth();

    const firstDayIndex =(new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMouth = new Date(year, month+1, 0).getDate();

    // Добавляем пустые ячейки перед первым числом месяца
    for(let i =0; i < firstDayIndex; i++){
      this.days.push(null);
    }

    // Заполняем сетку объектами дней текущего месяца
    for(let day=1; day <= daysInMouth; day++){
      const date =new Date( year, month, day);
      this.days.push({
        date,
        dateStr: this.formatData(date)
      })
    }
  }

  // Переключает отображаемый месяц на заданное смещение
  changeMouth(offset: number): void{
    this.currentData = new Date(
      this.currentData.getFullYear(),
      this.currentData.getMonth() + offset,
      1
    );
    this.buildCalendare();
  }

  // Сохраняет выбранную пользователем дату при клике на ячейку
  selectDate(day: CalendarDay | null): void{
    if(day){
      this.selectData = day.date
    }
  }

   // Проверяет, является ли переданная ячейка выбранной пользователем датой
  isSelect(day:CalendarDay | null): boolean{
    if (!day || !this.selectData) return false;
    return day.date.toDateString() === this.selectData.toDateString();
  }

  // Проверяет, соответствует ли переданная ячейка сегодняшнему дню
  isToday(day:CalendarDay | null): boolean{
    if(!day) return false;
    return day.date.toDateString() === new Date().toDateString();
  }

   // Проверяет, является ли текущий пользователь создателем
  isReporter(meeting: Meeting): boolean {
    if(!this.currentUser || meeting.reporter == null) return false;
    return String(meeting.reporter) === String(this.currentUser.id)
  }

  // Проверяет, присутствует ли текущий пользователь в списке участников
  isParticipant(meeting: Meeting): boolean {
    if(!this.currentUser || !meeting.userIds) return false;
    return meeting.userIds.some(id => String(id) === String(this.currentUser!.id));
  }

  // Преобразует объект Date в строку формата 'YYYY-MM-DD' с учётом локального часового пояса
  formatData(data :Date): string{
    const offset = data.getTimezoneOffset();
    const localDate = new Date(data.getTime() - offset * 60 * 1000);
    return localDate.toISOString().split('T')[0]
  }

  // Формирует текст подсказки для ячейки дня, если на эту дату есть встреч
  getDayTooltip(day :CalendarDay | null): string{
    if (!day) return '';
    const meeting = this.meetingsByDate[day.dateStr];
    if (!meeting?.length) return '';
    return $localize`:@@calendarDayTooltipViewMeeting:Click on a meeting to view`;
  }
}
