import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Task, TaskForm, Status, Prior } from '../../../../Models/task';
import { User } from '../../../../Models/user';

@Component({
  selector: 'app-edit-backlog',
  templateUrl: './edit-backlog.component.html',
  styleUrls: ['./edit-backlog.component.css']
})
export class EditBacklogComponent implements OnInit, OnChanges {
  @Input() task?: Task;
  @Input() users: User[] = []; // список пользователей для селектов

  // Событие для передачи обновлённой задачи родителю (или можно диспатчить экшен в NgRx Store)
  @Output() saveTask = new EventEmitter<Task>();

  taskForm!: FormGroup<TaskForm>;

  // Списки значений из Enum для *ngFor в HTML
  statuses = Object.values(Status);
  priors = Object.values(Prior);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    if (this.task) {
      this.patchForm(this.task);
    }
  }

  // Обновляем форму, если @Input() task пришёл асинхронно (например, из NgRx Store)
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['task'] && this.task && this.taskForm) {
      this.patchForm(this.task);
    }
  }

  private initForm(): void {
    this.taskForm = this.fb.nonNullable.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      status: [Status.InProgress, Validators.required],
      estimate: [0, [Validators.required, Validators.min(0)]],
      assignee: this.fb.control<User | null>(null),
      reporter: this.fb.control<User | null>(null, Validators.required),
      labels: [''],
      sprint: [1, [Validators.required, Validators.min(1)]],
      prior: [Prior.Medium, Validators.required]
    });
  }

  private patchForm(task: Task): void {
    this.taskForm.patchValue({
      name: task.name,
      description: task.description,
      status: task.status,
      estimate: task.estimate,
      assignee: task.assignee ?? null,
      reporter: task.reporter ?? null,
      labels: task.labels,
      sprint: task.sprint,
      prior: task.prior
    });
  }

  // Тот самый недостающий метод для (ngSubmit)="onSubmit()"
  onSubmit(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const updatedTask: Task = {
      ...this.task,
      ...this.taskForm.getRawValue()
    } as Task;

    this.saveTask.emit(updatedTask);
  }
}
