import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { StorageServices } from '../../../../Serves/storage-service/storage-services.service'; 
import { Task } from '../../../../Models/task'; 

@Component({
  selector: 'app-main-backlog',
  templateUrl: './main-backlog.component.html',
  styleUrls: ['./main-backlog.component.css']
})
export class MainBacklogComponent implements OnInit {

  constructor(private storageService: StorageServices) {}

  tasks$ : Observable<Task[]> = this.storageService.tasks$

  ngOnInit(): void {
    this.storageService.loadTask().subscribe();
  }

}
