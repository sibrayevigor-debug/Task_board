import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

import { commentsReducer } from '../../Store/comment/reducer';
import { CommentEffects } from '../../Store/comment/effects';

import{ MainCommentComponent } from './component/main-comment/main-comment.component'
import { CreateCommentComponent } from './component/create-comment/create-comment.component';
import { UpdateCommentComponent } from './component/update-comment/update-comment.component';

import {SharedModule} from '../Shared/shared.module';


@NgModule({
  declarations: [
    MainCommentComponent,
    CreateCommentComponent,
    UpdateCommentComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    StoreModule.forFeature('comments', commentsReducer),
    EffectsModule.forFeature([CommentEffects])
  ],
  exports: [
    MainCommentComponent 
  ],
  providers: [],
  bootstrap: []
})
export class CommentModule { }
