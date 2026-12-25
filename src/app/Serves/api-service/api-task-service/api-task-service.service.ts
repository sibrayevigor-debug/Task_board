import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {Task , Status} from '../../../Models/task'

@Injectable({
  providedIn: 'root'
})


export class ApiTaskService {

  // Базовый URL Fake API (json-server)
 private readonly apiUrl = 'http://localhost:3000/tasks';

  constructor(private http: HttpClient) { }

  // GET: список всех задач
  getItems(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
    }

  // GET: одна задача по id
  getItemById(id: string | number): Observable<Task>{
    return this.http.get<Task>(`${this.apiUrl}/${id}`);
  }

  // POST: создать новую задачу на сервере
  setItem(task: Omit<Task, 'id'>): Observable<Task>{
    return this.http.post<Task>(this.apiUrl, task)
  }

  // DELET: удаление задачи
  deletItem(id: string | number):  Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }

  // PATCH: изменение задачи
  patchItem(id: string | number, status: Status):  Observable<void>{
    return this.http.patch<void>(`${this.apiUrl}/${id}`, { status })
  }

  // PATCH: обновление оценки задачи после Planning Poke
  patchEstimate(id: string | number, estimate: number):Observable<void>{
    return this.http.patch<void>(`${this.apiUrl}/${id}`,{estimate})
  }

  // PUT: полное обновление задачи
  putItem(task: Task): Observable<Task>{
    return this.http.put<Task>(`${this.apiUrl}/${task.id}`, task)
  }
}
