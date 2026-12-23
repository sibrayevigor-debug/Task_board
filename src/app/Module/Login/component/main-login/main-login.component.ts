import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from '../../../../Models/user';
import * as UserActions from '../../../../Store/user/action';
import { selectAllUsers, loadindSpinerUsers } from '../../../../Store/user/selectors';

@Component({
  selector: 'app-main-login',
  templateUrl: './main-login.component.html',
  styleUrls: ['./main-login.component.css']
})

export class MainLoginComponent {

   // Поток со списком всех доступных пользователей из NgRx Store
  user$ : Observable<User[]> = this.store.select(selectAllUsers);

  // Поток состояния загрузки (используется для блокировки кнопок/полей в дочерних формах)
  isLoading$: Observable<boolean> = this.store.select(loadindSpinerUsers);

  constructor(private store: Store) {}

  // Обрабатывает выбор существующего пользователя для входа в систему
  onLogin(user: User): void {
    this.store.dispatch(UserActions.selectUser({ id: user.id }));
  }

   // Обрабатывает создание нового пользователя и последующий вход
  onCreate(name: string): void {
    this.store.dispatch(UserActions.createUsers({ users: { name } }));
  }
}
