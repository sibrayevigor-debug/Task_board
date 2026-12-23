import { Component, OnInit, SimpleChanges, Output, EventEmitter, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';

import {User} from '../../../../Models/user';
import { Meeting } from '../../../../Models/meeting';

export interface MeetingForm {
  name: FormControl<string>;
  reporter:FormControl<User | null>;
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
  @Input() currentUser: User | null = null;
  @Output() create = new EventEmitter<Omit<Meeting, 'id'>>()

  constructor(
    private fb: FormBuilder
  ){}

  ngOnInit(): void {
    this.initForm();
    if (this.currentUser) 
      this.meetingForm.controls.reporter.setValue(this.currentUser);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currentUser'] && this.currentUser && this.meetingForm) {
      this.meetingForm.controls.reporter.setValue(this.currentUser);
      }
  }

  private initForm(): void {
    this.meetingForm = this.fb.nonNullable.group({
      name: ['', Validators.required],
      reporter: this.fb.control<User | null>({  value: null,disabled: true }),
      description: [''],
      date: ['', Validators.required],
      nameUser: [[] as User[], Validators.required]
    });
  }

  // Обработчик отправки формы
  onSubmit(): void {

    // Если форма заполнена с ошибками — помечаем все поля как «тронутые»  и прерываем отправку
    if (this.meetingForm.invalid) {
      this.meetingForm.markAllAsTouched();
      return;
    }

    // Получаем значения формы в локальную переменную (не свойство класса)
    const raw = this.meetingForm.getRawValue();
    const reporter = raw.reporter ?? this.currentUser;

    // Если автор не определён, прерываем сохранение
    if (!reporter) {
      return;
    }

    // Формируем объект задачи без поля id (Omit<Task, 'id'>) для отправки в сервис
    const newMeeting: Omit<Meeting, 'id'> = {
      name: raw.name,
      description: raw.description,
      date: raw.date,
      reporter: reporter.id,
      userIds: raw.nameUser.map(user => user.id)
    };

    this.create.emit(newMeeting);

    // Сбрасываем форму к начальным значениям
    this.meetingForm.reset();
    this.meetingForm.controls.reporter.setValue(this.currentUser);
  }
}



