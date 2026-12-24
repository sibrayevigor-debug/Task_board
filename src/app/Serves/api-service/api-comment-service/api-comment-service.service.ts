import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

import { Comment } from '../../../Models/comment'

@Injectable({
  providedIn: 'root'
})
export class ApiCommentService {

  // Базовый URL Fake API (json-server)
  private readonly apiUrl = 'http://localhost:3000/comments';

  constructor(private http: HttpClient) { }

  // GET: поиск коминтария по taskId
  getCommentByTaskId(taskId: string | number): Observable<Comment[]> {
  return this.http.get<Comment[]>(this.apiUrl).pipe(
    map(comments => comments.filter(c => String(c.taskId) === String(taskId)))
  );
  }

  // POST: создать нового коминтария на сервере
  setComment(comment: Omit< Comment, 'id'>): Observable<Comment>{
    return this.http.post<Comment>(this.apiUrl, comment)
  }

  // DELET: удаление коминтария
  deletComment(id: string | number):  Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }

  // PATCH: изменение коминтарий
  patchComment(id: string | number, message: string):  Observable<void>{
    return this.http.patch<void>(`${this.apiUrl}/${id}`, { message })
  }
}
