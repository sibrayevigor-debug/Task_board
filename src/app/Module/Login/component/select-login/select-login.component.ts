import { Component, Input, Output,EventEmitter } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { User } from '../../../../Models/user';

@Component({
  selector: 'app-select-login',
  templateUrl: './select-login.component.html',
  styleUrls: ['./select-login.component.css']
})
export class SelectLoginComponent {
@Input() users: User[] | null = [];
@Input() isLoading: boolean | null = false;
@Output() login = new EventEmitter<User>();

// Отдельный контрол для выбора пользователя
  selectedUserControl = new FormControl<User | null>(null, {
    validators: [Validators.required]
  });

    onSubmit(): void {
    const user = this.selectedUserControl.value;
    if (!user) return;
    
    this.login.emit(user);
  }
}
