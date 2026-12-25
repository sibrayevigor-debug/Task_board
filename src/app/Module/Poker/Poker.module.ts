import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

import {MainPokerComponent} from './component/main-poker/main-poker.component'

import { tasksReducer } from '../../Store/task/reducer';


import { SharedModule } from '../Shared/shared.module';
import { from } from 'rxjs';

const routes: Routes = [
  {
    path: '',
    component: MainPokerComponent
  }
];

@NgModule({
  declarations: [
    MainPokerComponent

  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    RouterModule.forChild(routes),
    StoreModule.forFeature('', tasksReducer),
    EffectsModule.forFeature([])

  ],
  providers: [],
  bootstrap: []
})
export class PokerModule { }