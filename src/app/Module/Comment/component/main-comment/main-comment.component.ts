import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import {combineLatest, EMPTY, Observable, switchMap, map} from 'rxjs';

import { Comment } from '../../../../Models/comment';
import { User } from '../../../../Models/user';
import { loadCommentTaskId, createComment, deletComment } from '../../../../Store/comment/action';
import { selectCommentsByTaskId } from '../../../../Store/comment/selector';
import { selectAllUsers, selectCurrentUser } from '../../../../Store/user/selectors';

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

  // Поток всех пользователей из сторе
  users$: Observable<User[]> = this.store.select(selectAllUsers);
  
  // Поток с текущим авторизованным пользователем
  currentUser$: Observable<User | null> = this.store.select(selectCurrentUser);

  // Поток с текущим id
  taskId$: Observable<string | null> = this.route.paramMap.pipe(
    map(params => params.get('id'))
  )

  // Получаем taskId коминтария из параметров маршрута, запрашиваем её в Store и подписываемся на выборку по id
  comments$: Observable<Comment[] | undefined> = this.route.paramMap.pipe(switchMap(params => {
    const taskId = params.get('id');
    if (!taskId)  return EMPTY;
    this.store.dispatch(loadCommentTaskId({taskId}));
    return this.store.select(selectCommentsByTaskId(taskId));
  }));

  // Проверяем, является ли текущий пользователь автором (reporter) задачи
  isCommentAuthor(comment: Comment, currentUser: User| null): boolean {
    if(!currentUser) return false
    return String(currentUser.id) === String(comment.userId)
  }

  //Преобразует ID участника в строку с их именум.
  getName(userId: number | string, users: User[] | null): string {

    if (!users?.length) return `ID: ${userId}`;

    const user = users.find(u => String(u.id) === String(userId));
    return user ? user.name : `ID: ${userId}`
  }

  //Обработчик события создания нового коментария из дочернего компонента формы.
  onCreateComment(newComment: Omit<Comment, 'id'>): void {
    this.store.dispatch(createComment({ comment: newComment }));
  }

  // Удаляет задачу по id и перенаправляет пользователя на общий список задач
  onDeleteTask(id: string | number): void {
    this.store.dispatch(deletComment({ id }));
  }
}
