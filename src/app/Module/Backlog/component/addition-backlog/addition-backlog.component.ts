import {Component, OnInit, OnChanges, Input, Output, EventEmitter, SimpleChanges } from '@angular/core';
import {FormGroup} from '@angular/forms';
import { Router } from '@angular/router';

import {Task, Status, TaskForm} from '../../../../Models/task';
import {User} from '../../../../Models/user';

import {TaskFormService} from '../../../../Serves/form-service/task-form.service/task-form-service.service'

@Component({
  selector: 'app-addition-backlog',
  templateUrl: './addition-backlog.component.html',
  styleUrls: ['./addition-backlog.component.css'],
  providers: [TaskFormService]
})
export class AdditionBacklogComponent implements OnInit ,OnChanges {

  //Типизированная реактивная форма редактирования задачи
  taskForm!: FormGroup<TaskForm>;

  //Справочники статусов, приоритетов и функция сравнения пользователей из сервиса
  readonly statuses = this.taskFormService.statuses;
  readonly priors = this.taskFormService.priors;
  readonly compareUsers = this.taskFormService.compareUsers;

  // Список всех пользователей для выбора исполнителя (`assignee`)
  @Input() users: User[] | null = [];

  // Текущий авторизованный пользователь (подставляется как автор новой задачи)
  @Input() currentUser: User | null = null;

  // Событие отправки обновлённых данных задачи при сохранении формы
  @Output() create = new EventEmitter<Omit<Task, 'id'>>()

  constructor(
    private taskFormService: TaskFormService,
    private route: Router
  ) {}

  //Инициализирует форму и заполняет её данными, если объект `task` уже передан на момент создания компонента
  ngOnInit(): void {
    this.taskForm = this.taskFormService.createForm(this.currentUser)
  }

  // Обновляем форму, если @Input() task пришёл асинхронно (например, из NgRx Store)
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currentUser'] && this.currentUser && this.taskForm) {
      this.taskForm.controls.reporter.setValue(this.currentUser);
    }
  }

  // Обработчик отправки формы
  onSubmit(): void{

    // Проверяем, активна ли сессия (есть ли текущий пользователь)
    if (!this.currentUser) {
      this.route.navigate(['/login']);
      return;
    }


    // Если форма заполнена с ошибками — помечаем все поля как «тронутые»  и прерываем отправку
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    // Получаем значения формы в локальную переменную (не свойство класса)
    const raw = this.taskForm.getRawValue();

   // Отправляем действия. 
    this.create.emit({
    ...raw,
    status: Status.InProgress,
    assignee: raw.assignee?.length ? raw.assignee : null,
    reporter: this.currentUser 
    });

    // Сбрасываем форму к начальным значениям
    this.taskForm.reset();
    this.taskForm.controls.reporter.setValue(this.currentUser);
  }
}