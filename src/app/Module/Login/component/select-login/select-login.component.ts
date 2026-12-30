import { Component, Input, Output,EventEmitter } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { User } from '../../../../Models/user';

@Component({
  selector: 'app-select-login',
  templateUrl: './select-login.component.html',
  styleUrls: ['./select-login.component.css']
})
export class SelectLoginComponent {

  // Список доступных пользователей для выбора, переданный из родительского компонента
  @Input() users: User[] | null = [];

  // Флаг состояния загрузки (блокирует повторную отправку во время запроса)
  @Input() isLoading: boolean | null = false;

  // Событие выбора пользователя для входа в систему
  @Output() login = new EventEmitter<User>();

  // Отдельный контрол для выбора пользователя
  selectedUserControl = new FormControl<User | null>(null, {
    validators: [Validators.required]
  });

  // Обработчик отправки формы выбора пользователя
  onSubmit(): void {
    const user = this.selectedUserControl.value;
    if (!user) {
      this.selectedUserControl.markAsTouched();
      return;
    }
    
    this.login.emit(user);
  }
}
