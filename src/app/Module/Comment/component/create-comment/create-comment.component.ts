import { Component, OnChanges, Input, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { FormGroup } from '@angular/forms';

import { Comment, CommentForm } from '../../../../Models/comment';
import { User } from '../../../../Models/user';

import { CommentFormServiceService } from '../../../../Serves/form-service/comment-form-service/comment-form-service.service'

@Component({
  selector: 'app-create-comment',
  templateUrl: './create-comment.component.html',
  styleUrls: ['./create-comment.component.css']
})
export class CreateCommentComponent implements  OnChanges{

  //Типизированная реактивная форма редактирования задачи
  commentForm: FormGroup<CommentForm> = this.commentFormServiceService.createForm();
  
  // Текущий авторизованный пользователь (подставляется как автор новой задачи)
  @Input() currentUserId: string | number | null = null;
  @Input() currentTaskId: string | number | null = null;
  
  // Событие отправки обновлённых данных задачи при сохранении формы
  @Output() create = new EventEmitter<Omit<Comment, 'id'>>();

  constructor(
    private commentFormServiceService: CommentFormServiceService
  ) {}

  // Обновляем значения в форме при каждом изменении @Input()
  ngOnChanges( changes: SimpleChanges): void {
    if(changes['currentUserId'] || changes['currentTaskId']){
      this.commentForm.patchValue({
        userId: this.currentUserId,
        taskId: this.currentTaskId
      })
    }
  }

  // Обработчик отправки формы
  onSubmit(): void{

    // Если форма заполнена с ошибками — помечаем все поля как «тронутые»  и прерываем отправку
    if (this.commentForm.invalid) {
      this.commentForm.markAllAsTouched();
      return;
    }

    // Проверяем, что ID пользователя и задачи действительно пришли
    if (this.currentUserId === null || this.currentTaskId === null) {
      return;
    }

    // Получаем значения формы в локальную переменную (не свойство класса)
    const raw = this.commentForm.getRawValue();

   // Отправляем действия. 
    this.create.emit({
    message: raw.message,
    userId: this.currentUserId,
    taskId: this.currentTaskId
    });

    // Сбрасываем форму к начальным значениям
    this.commentForm.reset();
  }
}
