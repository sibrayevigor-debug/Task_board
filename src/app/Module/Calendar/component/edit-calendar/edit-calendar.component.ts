import { Component, OnInit, OnChanges, SimpleChanges, Output, EventEmitter, Input } from '@angular/core';
import { FormGroup} from '@angular/forms';

import {User} from '../../../../Models/user';
import {Meeting , MeetingForm} from '../../../../Models/meeting';

import {MeetingFormService} from '../../../../Serves/form-service/meeting-form-service/meeting-form-service.service'

@Component({
  selector: 'app-edit-calendar',
  templateUrl: './edit-calendar.component.html',
  styleUrls: ['./edit-calendar.component.css'],
  providers: [MeetingFormService]
})
export class EditCalendarComponent implements OnInit, OnChanges{

  //Типизированная реактивная форма редактирования встречи 
  meetingForm!: FormGroup<MeetingForm>;

  // Функция сравнения объектов пользователей для директивы [compareWith] в шаблоне
  readonly compareUsers = this.meetingFormService.compareUsers;

  // Редактируемая события, переданная от родительского компонента
  @Input() meeting?: Meeting;
  
  // Список всех пользователей для выбора участников (userIds)
  @Input() users: User[] | null = []; 
  
  // Событие отправки обновлённых данных встречи при сохранении формы
  @Output() edit = new EventEmitter<Meeting>()
  @Output() delete = new EventEmitter<string | number>();

  constructor(
      private meetingFormService: MeetingFormService
  ) {}

  //Инициализирует форму и заполняет её данными, если объект `meeting` уже передан на момент создания компонента
  ngOnInit(): void {
    this.meetingForm = this.meetingFormService.createForm();
    if (this.meeting) this.patchForm(this.meeting);
  }

  // Обновляем форму, если @Input() meeting пришёл асинхронно (например, из NgRx Store)
  ngOnChanges(changes: SimpleChanges): void {
  if ((changes['meeting']|| changes['users'] )&& this.meeting && this.meetingForm) {
    this.patchForm(this.meeting);
    }
  }

  //Заполняет контролы формы текущими значениями редактируемой встречи
  private patchForm(meeting:Meeting): void {

    // Находим объект автора по его ID
    const reporterUser = this.users?.find(
    u => String(u.id) === String(meeting.reporter)
    ) ?? null;


    // Преобразуем массив ID участников в массив объектов User[]
    const participantUsers = this.users?.filter(
      u => meeting.userIds.some(id => String(id) === String(u.id))
    ) ?? [];

      this.meetingForm.patchValue({
        name: meeting.name,
        description: meeting.description,
        date: meeting.date,
        reporter: reporterUser,
        nameUser: participantUsers
      });
  }

  // Обработчик отправки формы
  onSubmit(): void {

    // Если форма заполнена с ошибками — помечаем все поля как «тронутые»  и прерываем отправку
    if (this.meetingForm.invalid || !this.meeting) {
      this.meetingForm.markAllAsTouched();
      return;
    }

    // Получаем значения формы в локальную переменную (не свойство класса)
    const raw = this.meetingForm.getRawValue();

    // Отправляем действия. 
    this.edit.emit({
      ...this.meeting,
      name: raw.name,
      description: raw.description,
      date: raw.date,
      reporter:  raw.reporter ? raw.reporter.id : this.meeting.reporter,
      userIds: raw.nameUser.map(user => user.id)
    });
  }
  
  // события удоления события
  onDeleteMeeting(id: string | number): void {
  this.delete.emit(id);
  }
}
