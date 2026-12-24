import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators} from '@angular/forms';

import { Status, Prior, TaskForm} from '../../../Models/task';
import {User} from '../../../Models/user';

@Injectable({
  providedIn: 'root'
})
export class TaskFormService {

  readonly statuses = Object.values(Status);
  readonly priors = Object.values(Prior);

  constructor(
    private fb: FormBuilder,
  ) {};

  createForm(reporter: User | null = null): FormGroup<TaskForm> {
    return this.fb.nonNullable.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      status: [Status.InProgress, Validators.required],
      estimate: [0, [Validators.required, Validators.min(0)]],
      assignee: this.fb.control<User[] | null>([]),
      reporter: this.fb.control<User | null>({ value: reporter, disabled: true }),
      labels: [''],
      sprint: [1, [Validators.required, Validators.min(1)]],
      prior: [Prior.Medium, Validators.required]
    });
  }

  compareUsers(u1: User | null, u2: User | null): boolean {
    return u1 && u2 ? u1.id === u2.id : u1 === u2;
  }

}
