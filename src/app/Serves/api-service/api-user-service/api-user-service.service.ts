import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {User} from '../../../Models/user'

@Injectable({
  providedIn: 'root'
})
export class ApiUserService {

  // Базовый URL Fake API (json-server)
 private readonly apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) { }

  // GET: список всех пользователей
    getUser(): Observable<User[]> {
      return this.http.get<User[]>(this.apiUrl);
      }

   // POST: создать новую пользователя на сервере
   setUser(user: Omit<User, 'id'>): Observable<User>{
     return this.http.post<User>(this.apiUrl, user)
   }     


  
}
