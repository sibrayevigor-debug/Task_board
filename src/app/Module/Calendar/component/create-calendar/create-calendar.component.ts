import { Component, OnInit, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import {User} from '../../../../Models/user';

export interface MeetingForm {
  name: FormControl<string>;
  description: FormControl<string>;
  date:FormControl<string>;
  nameUser: FormControl<User[]>;
}

@Component({
  selector: 'app-create-calendar',
  templateUrl: './create-calendar.component.html',
  styleUrls: ['./create-calendar.component.css']
})
export class CreateCalendarComponent implements OnInit{
  meetingForm!: FormGroup<MeetingForm>;
  @Input() users: User[] = [];

  constructor(private fb: FormBuilder){}

  ngOnInit(): void {
    this.initForm();
  }

   private initForm(): void {
    this.meetingForm = this.fb.nonNullable.group({
      name: ['', Validators.required],
      description: [''],
      date: ['', Validators.required],
       nameUser: [[] as User[], Validators.required]
    });
  }

  onSubmit(): void {
    if (this.meetingForm.invalid) {
      return;
    }

    const formValue = this.meetingForm.getRawValue();
    console.log('Созданное событие:', formValue);
    // Здесь можно вызвать сервис или задиспатчить NgRx-экшен
  }
}



