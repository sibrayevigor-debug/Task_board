import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { FormGroup } from '@angular/forms';

import { CommentFormServiceService} from '../../../../Serves/form-service/comment-form-service/comment-form-service.service'

import { Comment, CommentForm } from '../../../../Models/comment';

@Component({
  selector: 'app-update-comment',
  templateUrl: './update-comment.component.html',
  styleUrls: ['./update-comment.component.css']
})
export class UpdateCommentComponent implements OnInit, OnChanges{

  //Типизированная реактивная форма редактирования задачи
  commentForm!: FormGroup<CommentForm> ;

  //Текущая задача, статус которой нужно отображать и менять 
  @Input() comment!: Comment;

  // Событие отправки обновлённых данных задачи при сохранении формы
  @Output() update = new EventEmitter<Comment>()
  @Output() delete = new EventEmitter<string | number>();

  constructor(
    private commentFormServiceService: CommentFormServiceService
  ) {}

  // Инициализируем форму и сразу заполняем её текущим комментарием
  ngOnInit(): void {
    this.commentForm = this.commentFormServiceService.createForm(
      this.comment?.userId ?? null,
      this.comment?.taskId ?? null
    );

    if(this.comment){
      this.commentForm.patchValue({
        message: this.comment.message
      });
    }
  }

  // Обновляем значения в форме при каждом изменении @Input()
    ngOnChanges( changes: SimpleChanges): void {
      if(changes['comment'] && this.comment && this.commentForm){
        this.commentForm.patchValue({
          message: this.comment.message,
          userId: this.comment.userId,
          taskId: this.comment.taskId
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

    // Получаем значения формы в локальную переменную (не свойство класса)
    const raw = this.commentForm.getRawValue();

   // Отправляем действия. 
    this.update.emit({
    id: this.comment.id,
    message: raw.message,
    userId: this.comment.userId,
    taskId: this.comment.taskId
    });
  }

  //Обработчик удаления задачи
  onDeleteComment(id: string | number): void {
  this.delete.emit(id);
  }
}
