import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

import { MainBoardComponent } from './component/main-board/main-board.component';
import { CompanentBoard } from './component/companent-board/companent-board.component'; 

import {SharedModule} from '../Shared/shared.module'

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
    RouterModule.forChild(routes)

  ],
  providers: [],
  bootstrap: []
})
export class BoardModule { }