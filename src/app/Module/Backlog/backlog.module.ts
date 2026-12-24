import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

import { tasksReducer } from '../../Store/task/reducer';
import { TasksEffects } from '../../Store/task/effects';

import { MainBacklogComponent } from './component/main-backlog/main-backlog.component'; 
import {BacklogInformationComponent } from './component/backlog-information/backlog-information.component';
import { AdditionBacklogComponent } from './component/addition-backlog/addition-backlog.component';
import { EditBacklogComponent } from './component/edit-backlog/edit-backlog.component';
import { UpdateStatusBacklogComponent } from './component/update-status-backlog/update-status-backlog.component'

import {SharedModule} from '../Shared/shared.module';
import {CommentModule} from '../Comment/Comment.module';

const routes: Routes = [
  { path: '', component: MainBacklogComponent,
    children: [
      { path: ':id', component: BacklogInformationComponent }
    ]
  }
];

@NgModule({
  declarations: [
    MainBacklogComponent,
    BacklogInformationComponent,
    AdditionBacklogComponent,
    EditBacklogComponent,
    UpdateStatusBacklogComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    CommentModule,
    RouterModule.forChild(routes),
    StoreModule.forFeature('tasks', tasksReducer),
    EffectsModule.forFeature([TasksEffects])

  ],
  providers: [],
  bootstrap: []
})
export class BacklogModule { }
