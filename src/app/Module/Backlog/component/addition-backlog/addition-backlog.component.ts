import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { take } from 'rxjs/operators';

import { Task, TaskForm, Status, Prior} from '../../../../Models/task';
import {User} from '../../../../Models/user';
import { createTask } from '../../../../Store/task/actions';
import { selectCurrentUser, selectAllUsers } from '../../../../Store/user/selectors';

@Component({
  selector: 'app-addition-backlog',
  templateUrl: './addition-backlog.component.html',
  styleUrls: ['./addition-backlog.component.css']
})
export class AdditionBacklogComponent implements OnInit {
  taskForm!: FormGroup<TaskForm>;

  statuses = Object.values(Status);
  priors = Object.values(Prior);
  users$ = this.store.select(selectAllUsers);

  constructor(
    private fb: FormBuilder,
    private store: Store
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
    this.store.select(selectCurrentUser).pipe(take(1)).subscribe((currentUser) =>{
    const newTask: Omit<Task, 'id'> = {
    ...raw,
    assignee: raw.assignee ?? undefined,
    reporter: raw.reporter ?? currentUser
    };

   // Отправляем действие (Action) в Store. 
    this.store.dispatch(createTask({ task: newTask }));

    // Сбрасываем форму к начальным значениям
    this.taskForm.reset();
  });

   }
}