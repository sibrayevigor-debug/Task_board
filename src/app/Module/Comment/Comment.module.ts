import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

import { commentsReducer } from '../../Store/comment/reducer';
import { CommentEffects } from '../../Store/comment/effects';

import{ MainCommentComponent } from './component/main-comment/main-comment.component'

import {SharedModule} from '../Shared/shared.module';

const routes: Routes = [
  { path: '', component: MainCommentComponent,
    children: [
      { path: ':id', component: MainCommentComponent }
    ]
  }
];

@NgModule({
  declarations: [
    MainCommentComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    RouterModule.forChild(routes),
    StoreModule.forFeature('comments', commentsReducer),
    EffectsModule.forFeature([CommentEffects])
  ],
  providers: [],
  bootstrap: []
})
export class CommentModule { }
