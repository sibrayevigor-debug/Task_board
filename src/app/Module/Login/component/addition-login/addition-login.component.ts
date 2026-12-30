import { Component, Input, Output,EventEmitter } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-addition-login',
  templateUrl: './addition-login.component.html',
  styleUrls: ['./addition-login.component.css']
})
export class AdditionLoginComponent {

// Флаг состояния загрузки (блокирует повторную отправку во время запроса)
@Input() isLoading: boolean | null = false;

// Событие создания нового пользователя (передаёт очищенное имя родителю)
@Output() create = new EventEmitter<string>();

  // Типизированный контрол поля ввода имени (при reset() сбрасывается в '')
  createUserControl = new FormControl<string>('', {
    nonNullable: true,
    validators: [Validators.required]
  });

  // Обработчик отправки формы создания пользователя
  onCreate() : void{
    const trimmedName = this.createUserControl.value.trim();
    if (!trimmedName){
      this.createUserControl.markAsTouched();
      return;
    } 
  
    this.create.emit(trimmedName);
    this.createUserControl.reset();
  }
}
