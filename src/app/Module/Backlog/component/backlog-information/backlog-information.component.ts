import { Component, OnInit } from '@angular/core';
import { ActivatedRoute} from '@angular/router';
import { StorageServices } from '../../../../Serves/storage-service/storage-services.service'; 
import { Task } from '../../../../Models/task'; 

@Component({
  selector: 'app-backlog-information',
  templateUrl: './backlog-information.component.html',
  styleUrls: ['./backlog-information.component.css']
})
export class BacklogInformationComponent  implements OnInit{
   task?: Task;

   constructor(
    private route: ActivatedRoute,
    private storageService: StorageServices){}

  ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    const id = params.get('id');

    if (id) {
      this.storageService.getTaskById(id).subscribe(task => {
        this.task = task;
        });
      }
    });
  }
}
