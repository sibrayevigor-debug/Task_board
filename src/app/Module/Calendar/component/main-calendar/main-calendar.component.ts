import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-main-calendar',
  templateUrl: './main-calendar.component.html',
  styleUrls: ['./main-calendar.component.css']
})
export class MainCalendarComponent implements OnInit{

  currentData = new Date();
  selectData: Date | null = null;
  days: (Date | null)[] = [];
  weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  ngOnInit(): void {
    this.buildCalendare();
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

  
}
