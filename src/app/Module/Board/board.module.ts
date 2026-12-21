import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

import { tasksReducer } from '../../Store/task/reducer';
import { TasksEffects } from '../../Store/task/effects';

import { MainBoardComponent } from './component/main-board/main-board.component';
import { CompanentBoard } from './component/companent-board/companent-board.component'; 
import { SharedModule } from '../Shared/shared.module';

const routes: Routes = [
  {
    path: '',
    component: MainBoardComponent, // или CompanentBoardComponent, если доска рендерится напрямую
  }
];

@NgModule({
  declarations: [
    MainBoardComponent,
    CompanentBoard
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
export class BoardModule { }