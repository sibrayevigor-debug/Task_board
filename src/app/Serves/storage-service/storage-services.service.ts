import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';
import {ApiService } from '../api-service/api-service.service'

import {Task} from '../../Models/task'


@Injectable({
  providedIn: 'root'
})
export class StorageServices {

  // Приватный BehaviorSubject для хранения текущего списка задач
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  
  //Публичный поток (Observable) для подписки в компонентах
  public readonly tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

  constructor(private tasksApi : ApiService) { }

  public get tasks() : Task[]{
    return this.tasksSubject.getValue();
  }

  public set tasks(value : Task[]){
    this.tasksSubject.next(value);
  }

  returnList(): void {
        this.tasksApi.getItems().subscribe({
            next: receivedItems => {
                this.tasksSubject.next(receivedItems);
            },
            error: () => {
                this.tasksSubject.next([]);
            },
        });
    }

  loadTask(): Observable<Task[]>{
    return this.tasksApi.getItems().pipe(
      tap((task) => this.tasks = task)
    );
  }

   getTaskById(id: string | number): Observable<Task>{
    return this.tasksApi.getItemById(id)
   }

   setItem(task: Omit<Task, 'id'>): Observable<Task>{
     // Добавляем новую задачу в текущий массив хранилища
    return this.tasksApi.setItem(task).pipe(
      tap((createdTask)=> { this.tasks = 
        [...this.tasks, createdTask];
      }),
    );
   }


}
