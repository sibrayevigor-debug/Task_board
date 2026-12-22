import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, switchMap, map, EMPTY} from 'rxjs';

import { Meeting } from '../../../../Models/meeting';
import { loadMeetingByData } from '../../../../Store/meeting/action';
import {selectCurrentUserMeetings } from '../../../../Store/meeting/selector';

@Component({
  selector: 'app-information-calendar',
  templateUrl: './information-calendar.component.html',
  styleUrls: ['./information-calendar.component.css']
})
export class InformationCalendarComponent implements OnInit{

  private route = inject(ActivatedRoute);

  // Получаем дату из параметров маршрута (:date) и фильтруем митинги текущего пользователя за этот день
  meeting$: Observable<Meeting[]> = this.route.paramMap.pipe(switchMap(params => {
    const date = params.get('date');
    if (!date)  return EMPTY;

    return this.store.select(selectCurrentUserMeetings).pipe(
      map(meetings => meetings.filter(m => m.date === date))
    )
  }));

  ngOnInit(): void {
    
  }

  

  constructor(
      private store: Store
    ){}

}
