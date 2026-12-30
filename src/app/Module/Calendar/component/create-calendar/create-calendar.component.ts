import { Component, OnInit, OnChanges, SimpleChanges, Output, EventEmitter, Input } from '@angular/core';
import { FormGroup} from '@angular/forms';
import { Router } from '@angular/router';

import {User} from '../../../../Models/user';
import {Meeting , MeetingForm} from '../../../../Models/meeting';

import {MeetingFormService} from '../../../../Serves/form-service/meeting-form-service/meeting-form-service.service'

@Component({
  selector: 'app-create-calendar',
  templateUrl: './create-calendar.component.html',
  styleUrls: ['./create-calendar.component.css'],
  providers: [MeetingFormService]
})
export class CreateCalendarComponent implements OnInit , OnChanges{

  //Типизированная реактивная форма редактирования встречи
  meetingForm!: FormGroup<MeetingForm>;

  //Функция сравнения объектов пользователей для директивы `[compareWith]` в шаблоне
  readonly compareUsers = this.meetingFormService.compareUsers;

  //Список всех пользователей для выбора участников встречи
  @Input() users: User[] = [];

  //Текущий авторизованный пользователь (подставляется как автор встречи)
  @Input() currentUser: User | null = null;

  // Событие отправки данных новой встречи (без поля `id`) родительскому компоненту
  @Output() create = new EventEmitter<Omit<Meeting, 'id'>>()

  constructor(
      private meetingFormService: MeetingFormService,
      private router: Router
  ) {}

  //Инициализирует форму и заполняет её данными, если объект `meeting` уже передан на момент создания компонента
  ngOnInit(): void {
    this.meetingForm = this.meetingFormService.createForm(this.currentUser)
  }

  // Обновляем форму, если @Input() meeting пришёл асинхронно (например, из NgRx Store)
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currentUser'] && this.currentUser && this.meetingForm) {
      this.meetingForm.controls.reporter.setValue(this.currentUser);
      }
  }

  // Обработчик отправки формы
  onSubmit(): void {

    if (!this.currentUser) {
    this.router.navigate(['/login']);
    return;
    }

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

    // Отправляем действия. 
    this.create.emit({
      name: raw.name,
      description: raw.description,
      date: raw.date,
      reporter: reporter.id,
      userIds: raw.nameUser.map(user => user.id)
    });

    // Сбрасываем форму к начальным значениям
    this.meetingForm.reset();
    this.meetingForm.controls.reporter.setValue(this.currentUser);
  }
}



