import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Task, TaskForm, Status, Prior} from '../../../../Models/task';
import {User} from '../../../../Models/user';

@Component({
  selector: 'app-addition-backlog',
  templateUrl: './addition-backlog.component.html',
  styleUrls: ['./addition-backlog.component.css']
})
export class AdditionBacklogComponent implements OnInit {
  taskForm!: FormGroup<TaskForm>;

  readonly statuses = Object.values(Status);
  readonly priors = Object.values(Prior);

  @Input() users: User[] | null = [];
  @Input() currentUser: User | null = null;
  @Output() create = new EventEmitter<Omit<Task, 'id'>>()

  constructor(
    private fb: FormBuilder,
  ) {};

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.taskForm = this.fb.nonNullable.group({
      name: ['', [Validators.required, ]],
      description: [''],
      status: [Status.InProgress, Validators.required], // по умолчанию 'IN_PROGRESS'
      estimate: [0, [Validators.required, Validators.min(0)]],
      assignee: this.fb.control<User | null>(null),
      reporter: this.fb.control<User | null>(null,  /*Validators.required*/  ),
      labels: [''],
      sprint: [1, [Validators.required, Validators.min(1)]],
      prior: [Prior.Medium, Validators.required] // по умолчанию 'MEDIUM'
    });
  }

   // Обработчик отправки формы
   onSubmit(): void{
     // Если форма заполнена с ошибками — помечаем все поля как «тронутые»  и прерываем отправку
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

     // Получаем значения формы в локальную переменную (не свойство класса)
    const raw = this.taskForm.getRawValue();

    // Формируем объект задачи без поля id (Omit<Task, 'id'>) для отправки в сервис
    const newTask: Omit<Task, 'id'> = {
    ...raw,
    assignee: raw.assignee ?? undefined,
    reporter: raw.reporter ?? this.currentUser 
    };

   // Отправляем действия. 
    this.create.emit(newTask);

    // Сбрасываем форму к начальным значениям
    this.taskForm.reset();
   }
}