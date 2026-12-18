import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { Task, Status, Prior} from '../../../../Models/task';
import {User} from '../../../../Models/user';
import { StorageServices } from '../../../../Serves/storage-service/storage-services.service'; 

interface TaskForm {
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
export class AdditionBacklogComponent implements OnInit {
  taskForm!: FormGroup<TaskForm>;

  statuses = Object.values(Status);
  priors = Object.values(Prior);
  users: User[] = [];

  constructor(
    private fb: FormBuilder,
    private storageService: StorageServices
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
    reporter: raw.reporter!
    };

    this.storageService.setItem(newTask).subscribe({
    next: (createdTask) => {
      console.log('Задача успешно создана:', createdTask);
      // Сбрасываем форму к начальным значениям после успешного сохранения
      this.taskForm.reset();
    },
    error: (err) => {
      console.error('Ошибка при создании задачи:', err);
    }
  })

   }
}