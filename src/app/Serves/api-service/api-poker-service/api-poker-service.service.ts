import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

import { PokerSession } from '../../../Models/poker'

@Injectable({
  providedIn: 'root'
})
export class ApiPokerService {

  // Базовый URL Fake API (json-server)
  private readonly apiUrl = 'http://localhost:3000/poker';

  constructor(private http: HttpClient) { }

  // GET: одна сессия по taskId
  getSessionByTaskId( taskId: string | number): Observable<PokerSession | null>{
    return this.http.get<PokerSession[]>(`${this.apiUrl}?taskId=${taskId}`).pipe(
      map((sessions)=> (sessions.length > 0 ? sessions[0]: null))
    );
  }

  // POST: создать новую сессии на сервере
  setSession(session: Omit<PokerSession, 'id'>): Observable<PokerSession>{
    return this.http.post<PokerSession>(this.apiUrl, session)
  }

  // PATCH: обновление статуса сессии 
  patchSession(id: string | number, changes: Partial<PokerSession> ):Observable<PokerSession>{
    return this.http.patch<PokerSession>(`${this.apiUrl}/${id}`,changes)
  }

  // DELET: удаление сессии
  deletSession(id: string | number):  Observable<void>{
  return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }
}
