import { Component, Input, OnChanges, OnInit, SimpleChanges, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';

import { Task, Status, Prior } from '../../../../Models/task';
import { User } from '../../../../Models/user';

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
  selector: 'app-edit-backlog',
  templateUrl: './edit-backlog.component.html',
  styleUrls: ['./edit-backlog.component.css']
})
export class EditBacklogComponent implements OnInit, OnChanges {
  @Input() task?: Task;
  @Input() users: User[] | null = []; 
  @Output() edit = new EventEmitter<Task>()

  taskForm!: FormGroup<TaskForm>;

  // Списки значений из Enum для *ngFor в HTML
  statuses = Object.values(Status);
  priors = Object.values(Prior);
  readonly Status = Status;

  constructor(private fb: FormBuilder,) {};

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
      reporter: this.fb.control<User | null>({  value: null,disabled: true }),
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
    if (this.taskForm.invalid || !this.task) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const editTask: Task = {
      ...this.task,
      ...this.taskForm.getRawValue()
    } as Task;

    // Отправляем действие. 
    this.edit.emit(editTask)
  }

  compareUsers(u1: User | null, u2: User | null): boolean {
  return u1 && u2 ? u1.id === u2.id : u1 === u2;
  }

  onStatusChange(event : Event): void{
    const isChecked = (event.target as HTMLInputElement).checked;
    this.taskForm.patchValue({
      status: isChecked? Status.Completed: Status.InProgress
    });
  }
}
