import { Component, OnInit, OnChanges, Input, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';

import { Task, Status, Prior} from '../../../../Models/task';
import {User} from '../../../../Models/user';

export interface TaskForm {
  name: FormControl<string>;
  description: FormControl<string>;
  status: FormControl<Status>;
  estimate: FormControl<number>;
  assignee: FormControl<User | null>;
  reporter: FormControl<User | null>;
  labels: FormControl<string>;
  sprint: FormControl<number>;
  prior: FormControl<Prior>;
}

@Component({
  selector: 'app-addition-backlog',
  templateUrl: './addition-backlog.component.html',
  styleUrls: ['./addition-backlog.component.css']
})
export class AdditionBacklogComponent implements OnInit ,OnChanges {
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
    if (this.currentUser) 
       this.taskForm.controls.reporter.setValue(this.currentUser);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currentUser'] && this.currentUser && this.taskForm) {
      this.taskForm.controls.reporter.setValue(this.currentUser);
    }
  }

  private initForm(): void {
    this.taskForm = this.fb.nonNullable.group({
      name: ['', [Validators.required, ]],
      description: [''],
      status: [Status.InProgress, Validators.required],
      estimate: [0, [Validators.required, Validators.min(0)]],
      assignee: this.fb.control<User | null>(null),
      reporter: this.fb.control<User | null>({ value: this.currentUser, disabled: true }),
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
    status: Status.InProgress,
    assignee: raw.assignee ?? undefined,
    reporter: this.currentUser 
    };

   // Отправляем действия. 
    this.create.emit(newTask);

    // Сбрасываем форму к начальным значениям
    this.taskForm.reset();
    this.taskForm.controls.reporter.setValue(this.currentUser);
  }

  compareUsers(u1: User | null, u2: User | null): boolean {
  return u1 && u2 ? u1.id === u2.id : u1 === u2;
}
}