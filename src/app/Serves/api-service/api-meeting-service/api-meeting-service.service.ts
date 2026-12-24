import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Meeting } from '../../../Models/meeting'

@Injectable({
  providedIn: 'root'
})
export class ApiMeetingService {

  // Базовый URL Fake API (json-server)
 private readonly apiUrl = 'http://localhost:3000/meetings';

  constructor(private http: HttpClient) { }

  // GET: список всех событий
  getMeeting(): Observable<Meeting[]> {
    return this.http.get<Meeting[]>(this.apiUrl);
  }

  // GET: поиск события по date
  getMeetingByData(data: string): Observable<Meeting[]> {
  return this.http.get<Meeting[]>(`${this.apiUrl}?date=${data}`);
  }

  // POST: создать нового события на сервере
  setMeeting(meeting: Omit< Meeting, 'id'>): Observable< Meeting>{
    return this.http.post<Meeting>(this.apiUrl, meeting)
  }

  // DELET: удаление события
  deletMeeting(id: string | number):  Observable<void>{
      return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }

  // PUT: полное обновление события
  putMeeting(meeting:  Meeting): Observable< Meeting>{
    return this.http.put< Meeting>(`${this.apiUrl}/${meeting.id}`, meeting)
  }
}
