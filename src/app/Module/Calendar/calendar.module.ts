import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

import { meetingsReducer } from '../../Store/meeting/reducer'; 
import { MeetingEffects } from '../../Store/meeting/effects'; 

import {MainCalendarComponent} from './component/main-calendar/main-calendar.component'
import {InformationCalendarComponent} from './component/information-calendar/information-calendar.component'

import { SharedModule } from '../Shared/shared.module';
import { CreateCalendarComponent } from './component/create-calendar/create-calendar.component';
import { DeletCalendarComponent } from './component/delet-calendar/delet-calendar.component';
import { EditCalendarComponent } from './component/edit-calendar/edit-calendar.component';
import { GridCalendarComponent } from './component/grid-calendar/grid-calendar.component';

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
    MainCalendarComponent,
    InformationCalendarComponent,
    CreateCalendarComponent,
    DeletCalendarComponent,
    EditCalendarComponent,
    GridCalendarComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    RouterModule.forChild(routes),
    StoreModule.forFeature('meetings', meetingsReducer),
    EffectsModule.forFeature([MeetingEffects])

  ],
  providers: [],
  bootstrap: []
})
export class CalendarModule { }