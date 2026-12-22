import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

import { tasksReducer } from '../../Store/task/reducer';
import { TasksEffects } from '../../Store/task/effects';

import {MainCalendarComponent} from './component/main-calendar/main-calendar.component'
import {InformationCalendarComponent} from './component/information-calendar/information-calendar.component'

import { SharedModule } from '../Shared/shared.module';

const routes: Routes = [
  {
    path: '',
    component: MainCalendarComponent, 
    children: [
      { path: ':date', component: InformationCalendarComponent }
    ]
  }
];



@NgModule({
  declarations: [
    MainCalendarComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    RouterModule.forChild(routes),
    StoreModule.forFeature('tasks', tasksReducer),
    EffectsModule.forFeature([TasksEffects])

  ],
  providers: [],
  bootstrap: []
})
export class CalendarModule { }