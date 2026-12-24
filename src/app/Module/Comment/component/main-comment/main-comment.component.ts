import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import {combineLatest, EMPTY, Observable, switchMap, map} from 'rxjs';

import { Comment } from '../../../../Models/comment';
import { loadCommentTaskId } from '../../../../Store/comment/action';
import { selectCommentsByTaskId } from '../../../../Store/comment/selector';

@Component({
  selector: 'app-main-comment',
  templateUrl: './main-comment.component.html',
  styleUrls: ['./main-comment.component.css']
})
export class MainCommentComponent {

  //Зависимости (все в едином стиле через inject)
  private route = inject(ActivatedRoute);
  private store = inject(Store);
  private router = inject(Router);

  // Получаем taskId коминтария из параметров маршрута, запрашиваем её в Store и подписываемся на выборку по id
  comments$: Observable<Comment[] | undefined> = this.route.paramMap.pipe(switchMap(params => {
    const taskId = params.get('id');
    if (!taskId)  return EMPTY;
    this.store.dispatch(loadCommentTaskId({taskId}));
    return this.store.select(selectCommentsByTaskId(taskId));
  }));
}
