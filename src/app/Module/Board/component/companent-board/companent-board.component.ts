import { Component, OnInit } from '@angular/core';
import {  map, Observable } from 'rxjs';
import { Task, Status } from '../../../../Models/task';
import { StorageServices } from '../../../../Serves/storage-service/storage-services.service'; 

@Component({
  selector: 'app-companent-board',
  templateUrl: './companent-board.component.html',
  styleUrls: ['./companent-board.component.css']
})
export class CompanentBoard implements OnInit {

  readonly status = Status;
  Items$!: Observable<Array<Task>>;
  inProgressTask$!: Observable<Array<Task>>;
  completedTask$!: Observable<Array<Task>>;

  constructor(private storageService: StorageServices) { }

  ngOnInit(): void {

    this.Items$ = this.storageService.loadTask();

    this.inProgressTask$ = this.Items$.pipe(
        map(items => items.filter(item => item.status === Status.InProgress)),
    );
    this.completedTask$ = this.Items$.pipe(
        map(items => items.filter(item => item.status === Status.Completed)),
    );

    this.storageService.returnList();
  }
}
