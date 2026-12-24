import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators} from '@angular/forms';

import { MeetingForm} from '../../../Models/meeting';
import {User} from '../../../Models/user';

@Injectable({
  providedIn: 'root'
})
export class MeetingFormService {

  constructor(
    private fb: FormBuilder
  ){}

  createForm(reporter: User | null = null): FormGroup<MeetingForm> {
    return this.fb.nonNullable.group({
      name: ['', Validators.required],
      reporter: this.fb.control<User | null>({ value: reporter, disabled: true }),
      description: [''],
      date: ['', Validators.required],
      nameUser: [[] as User[], Validators.required]
    });
  }

  compareUsers(u1: User | null, u2: User | null): boolean {
    return u1 && u2 ? u1.id === u2.id : u1 === u2;
  }
}
