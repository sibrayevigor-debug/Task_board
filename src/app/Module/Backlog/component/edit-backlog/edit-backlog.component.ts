import { Component, Input, OnChanges, OnInit, SimpleChanges, Output, EventEmitter } from '@angular/core';
import { FormGroup} from '@angular/forms';

import { Task, Status, TaskForm } from '../../../../Models/task';
import { User } from '../../../../Models/user';

import {TaskFormService} from '../../../../Serves/form-service/task-form.service/task-form-service.service'

@Component({
  selector: 'app-edit-backlog',
  templateUrl: './edit-backlog.component.html',
  styleUrls: ['./edit-backlog.component.css'],
  providers: [TaskFormService]
})
export class EditBacklogComponent implements OnInit, OnChanges {

  //Типизированная реактивная форма редактирования задачи
  taskForm!: FormGroup<TaskForm>;

  //Справочники статусов, приоритетов и функция сравнения пользователей из сервиса
  readonly statuses = this.taskFormService.statuses;
  readonly priors = this.taskFormService.priors;
  readonly compareUsers = this.taskFormService.compareUsers;
  readonly Status = Status;

  // Редактируемая задача, переданная от родительского компонента
  @Input() task?: Task;

  // Список всех пользователей для выбора исполнителя (assignee)
  @Input() users: User[] | null = []; 

  // Событие отправки обновлённых данных задачи при сохранении формы
  @Output() edit = new EventEmitter<Task>()
  @Output() delet = new EventEmitter<string | number>();

  constructor(
    private taskFormService: TaskFormService
  ) {};

  //Инициализирует форму и заполняет её данными, если объект `task` уже передан на момент создания компонента.
  ngOnInit(): void {
    this.taskForm = this.taskFormService.createForm();
    if (this.task) this.patchForm(this.task);
  }

  // Обновляем форму, если @Input() task пришёл асинхронно (например, из NgRx Store)
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['task'] && this.task && this.taskForm) {
      this.patchForm(this.task);
    }
  }

  //Заполняет контролы формы текущими значениями редактируемой задачи
  private patchForm(task: Task): void {
  this.taskForm.patchValue({
    ...task,
    assignee: task.assignee ?? [],
    reporter: task.reporter ?? null,
  });
}

  //Обработчик отправки формы `(ngSubmit)`.
  onSubmit(): void {
    if (this.taskForm.invalid || !this.task) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const raw = this.taskForm.getRawValue();

    // Отправляем действие. 
    this.edit.emit({
    ...this.task,
    ...raw,
    assignee: raw.assignee?.length ? raw.assignee : null,
    });
  }

  //Обработчик переключателя (чекбокса) выполнения задачи.
  onStatusChange(event : Event): void{
    const isChecked = (event.target as HTMLInputElement).checked;
    this.taskForm.patchValue({
      status: isChecked? Status.Completed: Status.InProgress
    });
  }

  //Обработчик удаления задачи
  onDeleteTask(id: string | number): void {
    this.delet.emit(id);
  }
  
}
