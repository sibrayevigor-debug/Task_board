import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import {User, UserState} from '../../Models/user'

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // !!! --- Используется для проверки. Заменить на сервер --- !!!
  private readonly initialState: UserState = {
    users: [
      { id: 1, name: 'Алексей' },
      { id: 2, name: 'Мария' }
    ],
    currentUser: null
  };
  // !!! --- Используется для проверки. Заменить на сервер --- !!!

  


  
}
